package com.craftvoy.schoolmanagement.onboarding.repository;

import com.craftvoy.schoolmanagement.onboarding.entity.OnboardingApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OnboardingApplicationRepository extends JpaRepository<OnboardingApplication, Long> {
    boolean existsByEmailIgnoreCase(String email);
    List<OnboardingApplication> findByStatusIgnoreCaseOrderByCreatedAtDesc(String status);
    Optional<OnboardingApplication> findByEmailIgnoreCase(String email);
}
