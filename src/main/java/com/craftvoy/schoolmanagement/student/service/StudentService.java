
package com.craftvoy.schoolmanagement.student.service;

import com.craftvoy.schoolmanagement.student.entity.Student;
import com.craftvoy.schoolmanagement.student.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Student save(Student item) {
        return repository.save(item);
    }

    public void deleteById(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("Student ID is required");
        }

        repository.deleteById(id);
    }
}
