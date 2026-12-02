package com.craftvoy.schoolmanagement.parent.service;

import com.craftvoy.schoolmanagement.parent.entity.Parent;
import com.craftvoy.schoolmanagement.parent.repository.ParentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ParentService {

    private final ParentRepository repository;

    public ParentService(ParentRepository repository) {
        this.repository = repository;
    }

    public List<Parent> findAll() {
        return repository.findAll();
    }

    public Parent save(Parent item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
