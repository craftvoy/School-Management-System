
package com.craftvoy.schoolmanagement.onboarding.repository;

import com.craftvoy.schoolmanagement.onboarding.entity.SignupEmailVerification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

public interface SignupEmailVerificationRepository
        extends JpaRepository<SignupEmailVerification, Long> {

    Optional<SignupEmailVerification> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    @Transactional
    void deleteByEmailIgnoreCase(String email);
}
