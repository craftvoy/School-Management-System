package com.craftvoy.schoolmanagement.user.controller;

import com.craftvoy.schoolmanagement.config.EmailService;
import com.craftvoy.schoolmanagement.user.LoginRequest;
import com.craftvoy.schoolmanagement.user.LoginResponse;
import com.craftvoy.schoolmanagement.user.entity.User;
import com.craftvoy.schoolmanagement.user.repository.UserRepository;
import com.craftvoy.schoolmanagement.user.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService service;
    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    private final SecureRandom secureRandom = new SecureRandom();

    public UserController(
            UserService service,
            UserRepository repository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {

        this.service = service;
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    // GET ALL USERS
    @GetMapping
    public List<User> getAll() {
        return service.findAll();
    }

    // CREATE USER
    @PostMapping
    public User create(@RequestBody User item) {
        return service.save(item);
    }

    // STEP 1: LOGIN AND SEND OTP
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        if (request.getEmail() == null ||
                request.getPassword() == null) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email and password are required.")
            );
        }

        User user = repository.findByEmail(
                request.getEmail().trim().toLowerCase()
        ).orElse(null);

        if (user == null ||
                user.getPassword() == null ||
                !passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", "Invalid email or password.")
            );
        }

        // Role is identified from the database.
        // The frontend does not need to send a role.

        if (!Boolean.TRUE.equals(user.getIsActive())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
                    Map.of(
                            "message",
                            "Your account is inactive. Contact administrator."
                    )
            );
        }

        String otp = String.format(
                "%06d",
                secureRandom.nextInt(1000000)
        );

        user.setOtp(passwordEncoder.encode(otp));
        user.setOtpExpiry(LocalDateTime.now().plusMinutes(5));

        repository.save(user);

        try {
            emailService.sendTestOtp(user.getEmail(), otp);

        } catch (MailException ex) {

            user.setOtp(null);
            user.setOtpExpiry(null);
            repository.save(user);

            System.err.println(
                    "Login OTP email failed: " + ex.getMessage()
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
                        "message",
                        "OTP sent successfully to your registered email.",
                        "email",
                        user.getEmail(),
                        "otpRequired",
                        true
                )
        );
    }

    // STEP 2: VERIFY LOGIN OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String enteredOtp = request.get("otp");

        if (email == null || enteredOtp == null ||
                email.isBlank() || enteredOtp.isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email and OTP are required.")
            );
        }

        User user = repository.findByEmail(
                email.trim().toLowerCase()
        ).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    Map.of("message", "User not found.")
            );
        }

        if (user.getOtp() == null || user.getOtpExpiry() == null) {
            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "No active OTP found. Please login again."
                    )
            );
        }

        if (LocalDateTime.now().isAfter(user.getOtpExpiry())) {

            user.setOtp(null);
            user.setOtpExpiry(null);
            repository.save(user);

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "OTP expired. Please login again."
                    )
            );
        }

        if (!passwordEncoder.matches(
                enteredOtp.trim(),
                user.getOtp())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", "Invalid OTP. Please try again.")
            );
        }

        user.setOtp(null);
        user.setOtpExpiry(null);
        repository.save(user);

        LoginResponse response = new LoginResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                "Login successful"
        );

        return ResponseEntity.ok(response);
    }

    // STEP 3: FORGOT PASSWORD - SEND RESET OTP
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");

        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email is required.")
            );
        }

        String normalizedEmail = email.trim().toLowerCase();

        User user = repository.findByEmail(
                normalizedEmail
        ).orElse(null);

        // Do not reveal whether an email is registered.
        if (user == null ||
                !Boolean.TRUE.equals(user.getIsActive())) {

            return ResponseEntity.ok(
                    Map.of(
                            "message",
                            "If an active account exists, a password reset OTP will be sent."
                    )
            );
        }

        String otp = String.format(
                "%06d",
                secureRandom.nextInt(1000000)
        );

        // Store hashed OTP separately from login OTP.
        user.setResetOtp(passwordEncoder.encode(otp));
        user.setResetOtpExpiry(
                LocalDateTime.now().plusMinutes(5)
        );

        repository.save(user);

        try {
            emailService.sendPasswordResetOtp(
                    user.getEmail(),
                    otp
            );

        } catch (MailException ex) {

            user.setResetOtp(null);
            user.setResetOtpExpiry(null);
            repository.save(user);

            System.err.println(
                    "Password reset OTP email failed: " + ex.getMessage()
            );

            return ResponseEntity.status(
                    HttpStatus.SERVICE_UNAVAILABLE
            ).body(
                    Map.of(
                            "message",
                            "Unable to send reset OTP. Please try again."
                    )
            );
        }

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Password reset OTP sent successfully.",
                        "email",
                        user.getEmail()
                )
        );
    }

    // STEP 4: VERIFY PASSWORD RESET OTP
    @PostMapping("/verify-reset-otp")
    public ResponseEntity<?> verifyResetOtp(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String enteredOtp = request.get("otp");

        if (email == null || enteredOtp == null ||
                email.isBlank() || enteredOtp.isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Email and OTP are required.")
            );
        }

        User user = repository.findByEmail(
                email.trim().toLowerCase()
        ).orElse(null);

        if (user == null ||
                user.getResetOtp() == null ||
                user.getResetOtpExpiry() == null) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Invalid or expired reset OTP.")
            );
        }

        if (LocalDateTime.now().isAfter(
                user.getResetOtpExpiry())) {

            user.setResetOtp(null);
            user.setResetOtpExpiry(null);
            repository.save(user);

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "Reset OTP expired. Request a new OTP."
                    )
            );
        }

        if (!passwordEncoder.matches(
                enteredOtp.trim(),
                user.getResetOtp())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", "Invalid reset OTP.")
            );
        }

        return ResponseEntity.ok(
                Map.of("message", "Reset OTP verified successfully.")
        );
    }

    // STEP 5: RESET PASSWORD
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String enteredOtp = request.get("otp");
        String newPassword = request.get("newPassword");
        String confirmPassword = request.get("confirmPassword");

        if (email == null || enteredOtp == null ||
                newPassword == null || confirmPassword == null ||
                email.isBlank() || enteredOtp.isBlank() ||
                newPassword.isBlank() || confirmPassword.isBlank()) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "All fields are required.")
            );
        }

        if (newPassword.length() < 8) {
            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "Password must contain at least 8 characters."
                    )
            );
        }

        if (!newPassword.equals(confirmPassword)) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Passwords do not match.")
            );
        }

        User user = repository.findByEmail(
                email.trim().toLowerCase()
        ).orElse(null);

        if (user == null ||
                !Boolean.TRUE.equals(user.getIsActive()) ||
                user.getResetOtp() == null ||
                user.getResetOtpExpiry() == null) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Invalid or expired reset OTP.")
            );
        }

        if (LocalDateTime.now().isAfter(
                user.getResetOtpExpiry())) {

            user.setResetOtp(null);
            user.setResetOtpExpiry(null);
            repository.save(user);

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "Reset OTP expired. Request a new OTP."
                    )
            );
        }

        if (!passwordEncoder.matches(
                enteredOtp.trim(),
                user.getResetOtp())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    Map.of("message", "Invalid reset OTP.")
            );
        }

        // Update password securely.
        user.setPassword(
                passwordEncoder.encode(newPassword)
        );

        // Clear reset OTP after successful password update.
        user.setResetOtp(null);
        user.setResetOtpExpiry(null);

        repository.save(user);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Password reset successfully. Please login."
                )
        );
    }

    // DELETE USER
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}