
package com.craftvoy.schoolmanagement.config;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.school.name:Your School}")
    private String schoolName;

    @Value("${app.school.tagline:School Management System}")
    private String tagline;

    @Value("${app.school.primary-color:#2457A7}")
    private String primaryColor;

    @Value("${app.school.contact-email:}")
    private String contactEmail;

    @Value("${app.school.contact-phone:}")
    private String contactPhone;

    @Value("${app.school.website:}")
    private String website;

    @Value("${app.frontend.base-url:http://localhost:5173}")
    private String frontendUrl;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    // LOGIN OTP EMAIL
    public void sendTestOtp(String email, String otp) {
        String content =
            "<h2>Login Verification</h2>" +
            "<p>Use the verification code below to complete your login.</p>" +
            otpBox(otp) +
            "<p>This OTP is valid for 5 minutes.</p>" +
            "<p>If you did not request this login, please ignore this email.</p>";

        sendHtmlEmail(
            email,
            schoolName + " - Login Verification",
            content
        );
    }

    // SIGNUP OTP EMAIL
    public void sendSignupOtp(String email, String otp) {
        String content =
            "<h2>Verify Your Email Address</h2>" +
            "<p>Thank you for choosing " + escapeHtml(schoolName) + ".</p>" +
            "<p>Please enter this OTP to verify your email address.</p>" +
            otpBox(otp) +
            "<p>This OTP is valid for 5 minutes.</p>" +
            "<p>If you did not request this, please ignore this email.</p>";

        sendHtmlEmail(
            email,
            schoolName + " - Email Verification",
            content
        );
    }

    // ONBOARDING APPLICATION RECEIVED
    public void sendOnboardingConfirmation(
            String email,
            String fullName,
            String onboardingType) {

        String content =
            "<h2>Application Received</h2>" +
            "<p>Hello " + escapeHtml(fullName) + ",</p>" +
            "<p>Thank you for registering with " +
            escapeHtml(schoolName) + ".</p>" +
            "<p>Your " + escapeHtml(onboardingType) +
            " application has been received successfully.</p>" +
            "<p><strong>Current Status: Pending Approval</strong></p>" +
            "<p>We will notify you by email once your application has been reviewed.</p>";

        sendHtmlEmail(
            email,
            schoolName + " - Application Received",
            content
        );
    }

    // APPLICATION APPROVED
    public void sendApprovalEmail(String email, String fullName) {

        String content =
            "<h2>Congratulations!</h2>" +
            "<p>Hello " + escapeHtml(fullName) + ",</p>" +
            "<p>Your onboarding application has been approved.</p>" +
            "<p>Your account has been created successfully.</p>" +
            "<p>You can now access the School Management System.</p>" +
            actionButton(frontendUrl + "/login", "Sign In");

        sendHtmlEmail(
            email,
            schoolName + " - Application Approved",
            content
        );
    }

    // APPLICATION REJECTED
    public void sendRejectionEmail(String email, String fullName) {

        String content =
            "<h2>Application Update</h2>" +
            "<p>Hello " + escapeHtml(fullName) + ",</p>" +
            "<p>Thank you for your interest in " +
            escapeHtml(schoolName) + ".</p>" +
            "<p>We regret to inform you that your onboarding application has not been approved.</p>" +
            "<p>Please contact the administration team if you need further information.</p>";

        sendHtmlEmail(
            email,
            schoolName + " - Application Update",
            content
        );
    }

    // PASSWORD RESET OTP EMAIL
    public void sendPasswordResetOtp(String email, String otp) {

        String content =
            "<h2>Password Reset Request</h2>" +
            "<p>We received a request to reset your password.</p>" +
            "<p>Use the verification code below to continue.</p>" +
            otpBox(otp) +
            "<p>This OTP is valid for 5 minutes.</p>" +
            "<p>If you did not request a password reset, please ignore this email.</p>";

        sendHtmlEmail(
            email,
            schoolName + " - Password Reset OTP",
            content
        );
    }

    // COMMON HTML EMAIL SENDER
    private void sendHtmlEmail(
            String to,
            String subject,
            String content) {

        try {
            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper =
                new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(
                buildTemplate(content),
                true
            );

            mailSender.send(message);

        } catch (MessagingException ex) {
            throw new IllegalStateException(
                "Unable to prepare email message.",
                ex
            );
        }
    }

    // COMMON EMAIL DESIGN
    private String buildTemplate(String content) {

        return "<!DOCTYPE html>" +
            "<html><body style='margin:0;padding:25px;background:#f4f7fb;font-family:Arial,sans-serif;'>" +
            "<div style='max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5eaf1;'>" +

            "<div style='background:" + escapeHtml(primaryColor) +
            ";padding:25px;text-align:center;color:#ffffff;'>" +
            "<h1 style='margin:0;font-size:24px;'>" +
            escapeHtml(schoolName) +
            "</h1>" +
            "<p style='margin:8px 0 0;font-size:13px;'>" +
            escapeHtml(tagline) +
            "</p></div>" +

            "<div style='padding:30px;color:#334155;font-size:15px;line-height:1.7;'>" +
            content +
            "</div>" +

            "<div style='background:#f8fafc;padding:20px;text-align:center;color:#64748b;font-size:12px;'>" +
            "<p style='margin:0 0 8px;'>Regards,<br><strong>" +
            escapeHtml(schoolName) + " Team</strong></p>" +
            contactDetails() +
            "<p style='margin-top:12px;'>This is an automated email. Please do not reply directly.</p>" +
            "</div></div></body></html>";
    }

    private String otpBox(String otp) {
        return "<div style='margin:25px 0;padding:18px;background:#eef4ff;border-radius:8px;text-align:center;'>" +
            "<span style='font-size:30px;font-weight:bold;letter-spacing:8px;color:" +
            escapeHtml(primaryColor) + ";'>" +
            escapeHtml(otp) +
            "</span></div>";
    }

    private String actionButton(String url, String label) {
        return "<div style='text-align:center;margin:25px 0;'>" +
            "<a href='" + escapeHtml(url) +
            "' style='background:" + escapeHtml(primaryColor) +
            ";color:#ffffff;text-decoration:none;padding:13px 28px;border-radius:6px;display:inline-block;font-weight:bold;'>" +
            escapeHtml(label) +
            "</a></div>";
    }

    private String contactDetails() {
        StringBuilder details = new StringBuilder();

        if (contactEmail != null && !contactEmail.isBlank()) {
            details.append("<p>Email: ")
                .append(escapeHtml(contactEmail))
                .append("</p>");
        }

        if (contactPhone != null && !contactPhone.isBlank()) {
            details.append("<p>Phone: ")
                .append(escapeHtml(contactPhone))
                .append("</p>");
        }

        if (website != null && !website.isBlank()) {
            details.append("<p>Website: ")
                .append(escapeHtml(website))
                .append("</p>");
        }

        return details.toString();
    }

    private String escapeHtml(String value) {
        if (value == null) {
            return "";
        }

        return value
            .replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace("\"", "&quot;")
            .replace("'", "&#39;");
    }
}
