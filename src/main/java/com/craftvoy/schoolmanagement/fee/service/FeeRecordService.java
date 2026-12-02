package com.craftvoy.schoolmanagement.fee.service;

import com.craftvoy.schoolmanagement.fee.entity.FeeRecord;
import com.craftvoy.schoolmanagement.fee.repository.FeeRecordRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FeeRecordService {

    private final FeeRecordRepository repository;

    public FeeRecordService(FeeRecordRepository repository) {
        this.repository = repository;
    }

    public List<FeeRecord> findAll() {
        return repository.findAll();
    }

    public FeeRecord save(FeeRecord item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
