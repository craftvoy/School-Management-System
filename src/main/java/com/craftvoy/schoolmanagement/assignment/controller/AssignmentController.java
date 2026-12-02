package com.craftvoy.schoolmanagement.assignment.controller;

import com.craftvoy.schoolmanagement.assignment.entity.Assignment;
import com.craftvoy.schoolmanagement.assignment.service.AssignmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/assignment")
public class AssignmentController {

    private final AssignmentService service;

    public AssignmentController(AssignmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Assignment> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Assignment create(@RequestBody Assignment item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
