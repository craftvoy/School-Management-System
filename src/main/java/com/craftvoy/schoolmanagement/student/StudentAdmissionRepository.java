
package com.craftvoy.schoolmanagement.student;

import com.craftvoy.schoolmanagement.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface StudentAdmissionRepository
        extends JpaRepository<Student, UUID> {

    boolean existsByAdmissionNo(String admissionNo);

}
