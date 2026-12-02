package com.craftvoy.schoolmanagement.fee.controller;

import com.craftvoy.schoolmanagement.fee.entity.FeeRecord;
import com.craftvoy.schoolmanagement.fee.service.FeeRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fee")
public class FeeRecordController {

    private final FeeRecordService service;

    public FeeRecordController(FeeRecordService service) {
        this.service = service;
    }

    @GetMapping
    public List<FeeRecord> getAll() {
        return service.findAll();
    }

    @PostMapping
    public FeeRecord create(@RequestBody FeeRecord item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
