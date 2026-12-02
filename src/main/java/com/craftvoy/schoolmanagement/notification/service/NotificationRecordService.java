package com.craftvoy.schoolmanagement.notification.service;

import com.craftvoy.schoolmanagement.notification.entity.NotificationRecord;
import com.craftvoy.schoolmanagement.notification.repository.NotificationRecordRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationRecordService {

    private final NotificationRecordRepository repository;

    public NotificationRecordService(NotificationRecordRepository repository) {
        this.repository = repository;
    }

    public List<NotificationRecord> findAll() {
        return repository.findAll();
    }

    public NotificationRecord save(NotificationRecord item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
