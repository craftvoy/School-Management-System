package com.craftvoy.schoolmanagement.attendance.controller;

import com.craftvoy.schoolmanagement.attendance.entity.AttendanceRecord;
import com.craftvoy.schoolmanagement.attendance.service.AttendanceRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceRecordController {

    private final AttendanceRecordService service;

    public AttendanceRecordController(AttendanceRecordService service) {
        this.service = service;
    }

    @GetMapping
    public List<AttendanceRecord> getAll() {
        return service.findAll();
    }

    @PostMapping
    public AttendanceRecord create(@RequestBody AttendanceRecord item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
