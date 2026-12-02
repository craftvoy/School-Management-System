package com.craftvoy.schoolmanagement.fee.repository;

import com.craftvoy.schoolmanagement.fee.entity.FeeRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeeRecordRepository
        extends JpaRepository<FeeRecord, Long> {
}
