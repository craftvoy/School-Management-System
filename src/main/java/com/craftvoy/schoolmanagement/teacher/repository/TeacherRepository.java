package com.craftvoy.schoolmanagement.teacher.repository;

import com.craftvoy.schoolmanagement.teacher.entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TeacherRepository
        extends JpaRepository<Teacher, Long> {
}
