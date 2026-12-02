package com.craftvoy.schoolmanagement.teacher.controller;

import com.craftvoy.schoolmanagement.teacher.entity.Teacher;
import com.craftvoy.schoolmanagement.teacher.service.TeacherService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teacher")
public class TeacherController {

    private final TeacherService service;

    public TeacherController(TeacherService service) {
        this.service = service;
    }

    @GetMapping
    public List<Teacher> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Teacher create(@RequestBody Teacher item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
