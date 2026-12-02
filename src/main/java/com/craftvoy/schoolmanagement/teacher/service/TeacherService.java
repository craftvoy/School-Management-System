package com.craftvoy.schoolmanagement.teacher.service;

import com.craftvoy.schoolmanagement.teacher.entity.Teacher;
import com.craftvoy.schoolmanagement.teacher.repository.TeacherRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TeacherService {

    private final TeacherRepository repository;

    public TeacherService(TeacherRepository repository) {
        this.repository = repository;
    }

    public List<Teacher> findAll() {
        return repository.findAll();
    }

    public Teacher save(Teacher item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
