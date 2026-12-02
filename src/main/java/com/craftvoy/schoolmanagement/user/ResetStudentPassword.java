
package com.craftvoy.schoolmanagement.user;

import com.craftvoy.schoolmanagement.user.entity.User;
import com.craftvoy.schoolmanagement.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class ResetStudentPassword {

    @Bean
    CommandLineRunner resetStudentPasswordRunner(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            User student = userRepository
                    .findByEmail("student1@test.com")
                    .orElseThrow(() ->
                            new IllegalStateException(
                                    "Student account not found"));

            student.setPassword(
                    passwordEncoder.encode("Student@123"));

            userRepository.save(student);

            System.out.println(
                    "Student password reset successfully.");
        };
    }
}
