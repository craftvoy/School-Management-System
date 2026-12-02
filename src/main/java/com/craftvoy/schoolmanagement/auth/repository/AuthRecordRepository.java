package com.craftvoy.schoolmanagement.auth.repository;

import com.craftvoy.schoolmanagement.auth.entity.AuthRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthRecordRepository
        extends JpaRepository<AuthRecord, Long> {
}
