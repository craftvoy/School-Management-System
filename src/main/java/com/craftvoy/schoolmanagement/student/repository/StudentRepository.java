
package com.craftvoy.schoolmanagement.student.repository;

import com.craftvoy.schoolmanagement.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface StudentRepository extends JpaRepository<Student, UUID> {
}
