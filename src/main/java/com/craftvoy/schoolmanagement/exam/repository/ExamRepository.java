package com.craftvoy.schoolmanagement.exam.repository;

import com.craftvoy.schoolmanagement.exam.entity.Exam;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExamRepository
        extends JpaRepository<Exam, Long> {
}
