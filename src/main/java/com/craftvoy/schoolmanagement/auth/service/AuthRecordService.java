package com.craftvoy.schoolmanagement.auth.service;

import com.craftvoy.schoolmanagement.auth.entity.AuthRecord;
import com.craftvoy.schoolmanagement.auth.repository.AuthRecordRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AuthRecordService {

    private final AuthRecordRepository repository;

    public AuthRecordService(AuthRecordRepository repository) {
        this.repository = repository;
    }

    public List<AuthRecord> findAll() {
        return repository.findAll();
    }

    public AuthRecord save(AuthRecord item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
