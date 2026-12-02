package com.craftvoy.schoolmanagement.auth.controller;

import com.craftvoy.schoolmanagement.auth.entity.AuthRecord;
import com.craftvoy.schoolmanagement.auth.service.AuthRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthRecordController {

    private final AuthRecordService service;

    public AuthRecordController(AuthRecordService service) {
        this.service = service;
    }

    @GetMapping
    public List<AuthRecord> getAll() {
        return service.findAll();
    }

    @PostMapping
    public AuthRecord create(@RequestBody AuthRecord item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
