package com.craftvoy.schoolmanagement.notification.controller;

import com.craftvoy.schoolmanagement.notification.entity.NotificationRecord;
import com.craftvoy.schoolmanagement.notification.service.NotificationRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notification")
public class NotificationRecordController {

    private final NotificationRecordService service;

    public NotificationRecordController(NotificationRecordService service) {
        this.service = service;
    }

    @GetMapping
    public List<NotificationRecord> getAll() {
        return service.findAll();
    }

    @PostMapping
    public NotificationRecord create(@RequestBody NotificationRecord item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
