
package com.craftvoy.schoolmanagement.config;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.security.SecureRandom;

@RestController
@RequestMapping("/api/email-test")
public class EmailTestController {

    private final EmailService emailService;

    public EmailTestController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/send-otp")
    public Map<String, String> sendOtp(
            @RequestParam String email) {

        String otp = String.format(
            "%06d",
            new SecureRandom().nextInt(1000000)
        );

        emailService.sendTestOtp(email, otp);

        return Map.of(
            "message", "Test OTP email sent successfully"
        );
    }
}
