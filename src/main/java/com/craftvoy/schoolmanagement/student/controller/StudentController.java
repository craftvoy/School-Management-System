
package com.craftvoy.schoolmanagement.student.controller;

import com.craftvoy.schoolmanagement.student.entity.Student;
import com.craftvoy.schoolmanagement.student.service.StudentService;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Student> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Student create(@RequestBody Student item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        service.deleteById(id);
    }
}
