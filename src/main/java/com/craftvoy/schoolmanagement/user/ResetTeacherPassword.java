
package com.craftvoy.schoolmanagement.user;

import com.craftvoy.schoolmanagement.user.entity.User;
import com.craftvoy.schoolmanagement.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class ResetTeacherPassword {

    @Bean
    CommandLineRunner resetTeacherPasswordRunner(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            User teacher = userRepository.findByEmail("teacher1@test.com")
                    .orElseThrow(() ->
                            new IllegalStateException("Teacher account not found"));

            teacher.setPassword(passwordEncoder.encode("Teacher@123"));
            userRepository.save(teacher);

            System.out.println("Teacher password reset successfully.");
        };
    }
}
