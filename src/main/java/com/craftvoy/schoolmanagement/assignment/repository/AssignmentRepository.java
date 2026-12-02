package com.craftvoy.schoolmanagement.assignment.repository;

import com.craftvoy.schoolmanagement.assignment.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssignmentRepository
        extends JpaRepository<Assignment, Long> {
}
