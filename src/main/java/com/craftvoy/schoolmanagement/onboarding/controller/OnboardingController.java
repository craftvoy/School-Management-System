package com.craftvoy.schoolmanagement.onboarding.controller;

import com.craftvoy.schoolmanagement.config.EmailService;
import com.craftvoy.schoolmanagement.onboarding.entity.OnboardingApplication;
import com.craftvoy.schoolmanagement.onboarding.entity.SignupEmailVerification;
import com.craftvoy.schoolmanagement.onboarding.repository.OnboardingApplicationRepository;
import com.craftvoy.schoolmanagement.onboarding.repository.SignupEmailVerificationRepository;
import com.craftvoy.schoolmanagement.user.entity.User;
import com.craftvoy.schoolmanagement.user.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/onboarding")
public class OnboardingController {

    private final OnboardingApplicationRepository applications;
    private final SignupEmailVerificationRepository verificationRepository;
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    private final SecureRandom secureRandom = new SecureRandom();

    private static final int OTP_EXPIRY_MINUTES = 5;
    private static final int VERIFICATION_TOKEN_EXPIRY_MINUTES = 10;

    private static final Set<String> ALLOWED_ONBOARDING_TYPES =
        Set.of("CUSTOMER", "PARTNER", "WORKFORCE");

    // Roles assigned by an administrator during approval.
    // SYSTEM_ADMIN is excluded from normal onboarding.
    private static final Map<String, Set<String>> ADMIN_ASSIGNABLE_ROLES = Map.of(
        "CUSTOMER", Set.of(
            "SCHOOL_ADMIN", "INSTITUTION", "TEACHER", "PARENT", "STUDENT"
        ),
        "PARTNER", Set.of("PARTNER"),
        "WORKFORCE", Set.of("OPERATION_SUPPORT", "CONTRACTOR")
    );

    public OnboardingController(
        OnboardingApplicationRepository applications,
        SignupEmailVerificationRepository verificationRepository,
        UserRepository users,
        PasswordEncoder passwordEncoder,
        EmailService emailService
    ) {
        this.applications = applications;
        this.verificationRepository = verificationRepository;
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    // --------------------------------------------------
    // 1. SEND SIGNUP EMAIL OTP
    // POST /api/onboarding/signup/send-otp
    // --------------------------------------------------

    @PostMapping("/signup/send-otp")
    public ResponseEntity<?> sendSignupOtp(
        @RequestBody Map<String, String> request
    ) {

        String email = normalizeEmail(request.get("email"));

        if (!isValidEmail(email)) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Please enter a valid email address.")
            );
        }

        if (users.findByEmail(email).isPresent()
                || applications.existsByEmailIgnoreCase(email)) {

            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                Map.of(
                    "message",
                    "An account or application already exists for this email."
                )
            );
        }

        String otp = String.format(
            "%06d",
            secureRandom.nextInt(1_000_000)
        );

        SignupEmailVerification verification =
            verificationRepository.findByEmailIgnoreCase(email)
                .orElseGet(SignupEmailVerification::new);

        verification.setEmail(email);
        verification.setOtpHash(passwordEncoder.encode(otp));
        verification.setOtpExpiry(
            LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES)
        );
        verification.setVerified(false);
        verification.setVerificationTokenHash(null);
        verification.setVerificationTokenExpiry(null);
        verification.setCreatedAt(LocalDateTime.now());

        verificationRepository.save(verification);

        try {

            emailService.sendSignupOtp(email, otp);

        } catch (MailException ex) {

            verificationRepository.deleteByEmailIgnoreCase(email);

            System.err.println(
                "Signup OTP email failed: " + ex.getMessage()
            );

            return ResponseEntity.status(
                HttpStatus.SERVICE_UNAVAILABLE
            ).body(
                Map.of(
                    "message",
                    "Unable to send OTP. Please try again."
                )
            );
        }

        return ResponseEntity.ok(
            Map.of(
                "message", "Signup OTP sent successfully.",
                "email", email,
                "otpRequired", true
            )
        );
    }

    // --------------------------------------------------
    // 2. VERIFY SIGNUP EMAIL OTP
    // POST /api/onboarding/signup/verify-otp
    // --------------------------------------------------

    @PostMapping("/signup/verify-otp")
    public ResponseEntity<?> verifySignupOtp(
        @RequestBody Map<String, String> request
    ) {

        String email = normalizeEmail(request.get("email"));
        String enteredOtp = request.get("otp");

        if (!isValidEmail(email)
                || enteredOtp == null
                || enteredOtp.isBlank()) {

            return ResponseEntity.badRequest().body(
                Map.of("message", "Valid email and OTP are required.")
            );
        }

        SignupEmailVerification verification =
            verificationRepository.findByEmailIgnoreCase(email)
                .orElse(null);

        if (verification == null) {
            return ResponseEntity.badRequest().body(
                Map.of(
                    "message",
                    "No active OTP found. Please request a new OTP."
                )
            );
        }

        if (verification.getOtpHash() == null
                || verification.getOtpExpiry() == null) {

            return ResponseEntity.badRequest().body(
                Map.of("message", "Please request a new OTP.")
            );
        }

        if (LocalDateTime.now().isAfter(verification.getOtpExpiry())) {

            verificationRepository.delete(verification);

            return ResponseEntity.badRequest().body(
                Map.of(
                    "message",
                    "OTP expired. Please request a new OTP."
                )
            );
        }

        if (!passwordEncoder.matches(
                enteredOtp.trim(),
                verification.getOtpHash())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of("message", "Invalid OTP. Please try again.")
            );
        }

        // Generate a secure verification token.
        byte[] tokenBytes = new byte[32];
        secureRandom.nextBytes(tokenBytes);

        String verificationToken = Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(tokenBytes);

        verification.setVerified(true);
        verification.setOtpHash(null);
        verification.setOtpExpiry(null);

        verification.setVerificationTokenHash(
            hashToken(verificationToken)
        );

        verification.setVerificationTokenExpiry(
            LocalDateTime.now().plusMinutes(
                VERIFICATION_TOKEN_EXPIRY_MINUTES
            )
        );

        verificationRepository.save(verification);

        return ResponseEntity.ok(
            Map.of(
                "message", "Email verified successfully.",
                "email", email,
                "verified", true,
                "verificationToken", verificationToken
            )
        );
    }

    // --------------------------------------------------
    // 3. SUBMIT ONBOARDING APPLICATION
    // POST /api/onboarding/applications
    // --------------------------------------------------

    @PostMapping("/applications")
    @Transactional
    public ResponseEntity<?> submit(

        @RequestBody OnboardingApplication request,

        @RequestHeader(
            value = "X-Email-Verification-Token",
            required = false
        ) String verificationToken

    ) {

        String type = upper(request.getOnboardingType());
        String email = normalizeEmail(request.getEmail());

        String username = request.getUsername() == null
            ? ""
            : request.getUsername().trim();

        if (!ALLOWED_ONBOARDING_TYPES.contains(type)) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Invalid onboarding type.")
            );
        }

        if (request.getFullName() == null
                || request.getFullName().isBlank()
                || !isValidEmail(email)
                || request.getPassword() == null
                || request.getPassword().length() < 8) {

            return ResponseEntity.badRequest().body(
                Map.of(
                    "message",
                    "Name, valid email and a password of at least 8 characters are required."
                )
            );
        }

        // Username is required during signup.
        if (username.isBlank()
                || username.length() < 3
                || username.length() > 30
                || !username.matches("^[A-Za-z0-9._-]+$")) {

            return ResponseEntity.badRequest().body(
                Map.of(
                    "message",
                    "Username must be 3–30 characters and contain only letters, numbers, dot, underscore or hyphen."
                )
            );
        }

        // Email verification is mandatory.
        if (verificationToken == null
                || verificationToken.isBlank()) {

            return ResponseEntity.status(
                HttpStatus.FORBIDDEN
            ).body(
                Map.of(
                    "message",
                    "Please verify your email before submitting the application."
                )
            );
        }

        SignupEmailVerification verification =
            verificationRepository.findByEmailIgnoreCase(email)
                .orElse(null);

        if (verification == null
                || !Boolean.TRUE.equals(verification.getVerified())
                || verification.getVerificationTokenHash() == null
                || verification.getVerificationTokenExpiry() == null) {

            return ResponseEntity.status(
                HttpStatus.FORBIDDEN
            ).body(
                Map.of(
                    "message",
                    "Email verification is required. Please verify your email again."
                )
            );
        }

        if (LocalDateTime.now().isAfter(
                verification.getVerificationTokenExpiry())) {

            verificationRepository.delete(verification);

            return ResponseEntity.status(
                HttpStatus.FORBIDDEN
            ).body(
                Map.of(
                    "message",
                    "Email verification expired. Please verify your email again."
                )
            );
        }

        String submittedTokenHash = hashToken(verificationToken);

        if (!MessageDigest.isEqual(
                submittedTokenHash.getBytes(StandardCharsets.UTF_8),
                verification.getVerificationTokenHash()
                    .getBytes(StandardCharsets.UTF_8))) {

            return ResponseEntity.status(
                HttpStatus.UNAUTHORIZED
            ).body(
                Map.of(
                    "message",
                    "Invalid email verification token."
                )
            );
        }

        if (users.findByEmail(email).isPresent()
                || applications.existsByEmailIgnoreCase(email)) {

            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                Map.of(
                    "message",
                    "An account or application already exists for this email."
                )
            );
        }

        // Username must not already belong to an existing user.
        if (users.findByNameIgnoreCase(username).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                Map.of("message", "This username is already taken.")
            );
        }

        request.setOnboardingType(type);

        // Never accept a role supplied by public signup.
        request.setRole("PENDING_ASSIGNMENT");

        request.setEmail(email);
        request.setUsername(username);

        // Store encoded password, never plain text.
        request.setPassword(
            passwordEncoder.encode(request.getPassword())
        );

        request.setStatus("PENDING");
        request.setCreatedAt(LocalDateTime.now());
        request.setReviewedAt(null);

        OnboardingApplication saved = applications.save(request);

        // Consume the verification token after successful submission.
        verificationRepository.delete(verification);

        boolean emailSent = true;

        try {

            emailService.sendOnboardingConfirmation(
                saved.getEmail(),
                saved.getFullName(),
                saved.getOnboardingType()
            );

        } catch (MailException ex) {

            emailSent = false;

            System.err.println(
                "Onboarding confirmation email failed: " + ex.getMessage()
            );
        }

        String message = emailSent
            ? "Application submitted successfully. Confirmation email sent."
            : "Application submitted successfully, but confirmation email could not be sent.";

        return ResponseEntity.status(HttpStatus.CREATED).body(
            Map.of(
                "id", saved.getId(),
                "status", saved.getStatus(),
                "emailSent", emailSent,
                "message", message
            )
        );
    }

    // --------------------------------------------------
    // 4. LIST ONBOARDING APPLICATIONS
    // GET /api/onboarding/applications
    // --------------------------------------------------

    @GetMapping("/applications")
    public List<Map<String, Object>> list(
        @RequestParam(defaultValue = "PENDING") String status
    ) {

        return applications.findByStatusIgnoreCaseOrderByCreatedAtDesc(status)
            .stream()
            .map(a -> Map.<String, Object>ofEntries(
                Map.entry("id", a.getId()),
                Map.entry("onboardingType", safe(a.getOnboardingType())),
                Map.entry("fullName", safe(a.getFullName())),
                Map.entry("username", safe(a.getUsername())),
                Map.entry("email", safe(a.getEmail())),
                Map.entry("role", safe(a.getRole())),
                Map.entry("phone", safe(a.getPhone())),
                Map.entry("organizationName", safe(a.getOrganizationName())),
                Map.entry("schoolCode", safe(a.getSchoolCode())),
                Map.entry("details", safe(a.getDetails())),
                Map.entry("status", safe(a.getStatus())),
                Map.entry(
                    "createdAt",
                    a.getCreatedAt() == null
                        ? ""
                        : a.getCreatedAt().toString()
                )
            ))
            .toList();
    }

    // --------------------------------------------------
    // 5. APPROVE APPLICATION
    // POST /api/onboarding/applications/{id}/approve
    // --------------------------------------------------

    @PostMapping("/applications/{id}/approve")
    @Transactional
    public ResponseEntity<?> approve(
        @PathVariable Long id,
        @RequestBody Map<String, String> request
    ) {

        String assignedRole = request == null
            ? ""
            : upper(request.get("role"));

        OnboardingApplication app =
            applications.findById(id).orElse(null);

        if (app == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                Map.of("message", "Application not found.")
            );
        }

        // Validate role against this application's onboarding type.
        Set<String> allowedRoles =
            ADMIN_ASSIGNABLE_ROLES.get(upper(app.getOnboardingType()));

        if (allowedRoles == null || !allowedRoles.contains(assignedRole)) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Invalid role for this onboarding type.")
            );
        }

        if (!"PENDING".equalsIgnoreCase(app.getStatus())) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Application has already been reviewed.")
            );
        }

        if (users.findByEmail(app.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                Map.of("message", "An account already exists for this email.")
            );
        }

        // Prevent approval if the username has already been taken.
        if (app.getUsername() != null
                && users.findByNameIgnoreCase(app.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                Map.of("message", "This username is already taken.")
            );
        }

        User user = new User();

        user.setName(app.getUsername());
        user.setFullName(app.getFullName());
        user.setEmail(app.getEmail());

        // Password is already encoded when the application was submitted.
        // Do not encode it again here.
        user.setPassword(app.getPassword());

        user.setRole(assignedRole);
        user.setIsActive(true);

        // Save the administrator-assigned role with the application.
        app.setRole(assignedRole);

        users.save(user);

        app.setStatus("APPROVED");
        app.setReviewedAt(LocalDateTime.now());

        applications.save(app);

        boolean emailSent = true;

        try {

            emailService.sendApprovalEmail(
                app.getEmail(),
                app.getFullName()
            );

        } catch (MailException ex) {

            emailSent = false;

            System.err.println(
                "Approval email failed: " + ex.getMessage()
            );
        }

        String message = emailSent
            ? "Application approved, account created and approval email sent."
            : "Application approved and account created, but approval email could not be sent.";

        return ResponseEntity.ok(
            Map.of(
                "message", message,
                "emailSent", emailSent
            )
        );
    }

    // --------------------------------------------------
    // 6. REJECT APPLICATION
    // POST /api/onboarding/applications/{id}/reject
    // --------------------------------------------------

    @PostMapping("/applications/{id}/reject")
    @Transactional
    public ResponseEntity<?> reject(@PathVariable Long id) {

        OnboardingApplication app =
            applications.findById(id).orElse(null);

        if (app == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                Map.of("message", "Application not found.")
            );
        }

        if (!"PENDING".equalsIgnoreCase(app.getStatus())) {
            return ResponseEntity.badRequest().body(
                Map.of("message", "Application has already been reviewed.")
            );
        }

        app.setStatus("REJECTED");
        app.setReviewedAt(LocalDateTime.now());

        applications.save(app);

        boolean emailSent = true;

        try {

            emailService.sendRejectionEmail(
                app.getEmail(),
                app.getFullName()
            );

        } catch (MailException ex) {

            emailSent = false;

            System.err.println(
                "Rejection email failed: " + ex.getMessage()
            );
        }

        String message = emailSent
            ? "Application rejected and notification email sent."
            : "Application rejected, but notification email could not be sent.";

        return ResponseEntity.ok(
            Map.of(
                "message", message,
                "emailSent", emailSent
            )
        );
    }

    // --------------------------------------------------
    // HELPER METHODS
    // --------------------------------------------------

    private static String normalizeEmail(String email) {
        return email == null
            ? ""
            : email.trim().toLowerCase(Locale.ROOT);
    }

    private static boolean isValidEmail(String email) {
        return email != null
            && email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");
    }

    private static String upper(String value) {
        return value == null
            ? ""
            : value.trim().toUpperCase(Locale.ROOT);
    }

    private static String safe(String value) {
        return value == null ? "" : value;
    }

    private static String hashToken(String token) {

        try {

            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                token.getBytes(StandardCharsets.UTF_8)
            );

            return HexFormat.of().formatHex(hash);

        } catch (Exception ex) {

            throw new IllegalStateException(
                "Unable to process verification token.",
                ex
            );
        }
    }
}