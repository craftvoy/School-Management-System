package com.craftvoy.schoolmanagement.exam.service;

import com.craftvoy.schoolmanagement.exam.entity.Exam;
import com.craftvoy.schoolmanagement.exam.repository.ExamRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ExamService {

    private final ExamRepository repository;

    public ExamService(ExamRepository repository) {
        this.repository = repository;
    }

    public List<Exam> findAll() {
        return repository.findAll();
    }

    public Exam save(Exam item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
