package com.craftvoy.schoolmanagement.assignment.service;

import com.craftvoy.schoolmanagement.assignment.entity.Assignment;
import com.craftvoy.schoolmanagement.assignment.repository.AssignmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AssignmentService {

    private final AssignmentRepository repository;

    public AssignmentService(AssignmentRepository repository) {
        this.repository = repository;
    }

    public List<Assignment> findAll() {
        return repository.findAll();
    }

    public Assignment save(Assignment item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
