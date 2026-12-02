package com.craftvoy.schoolmanagement.exam.controller;

import com.craftvoy.schoolmanagement.exam.entity.Exam;
import com.craftvoy.schoolmanagement.exam.service.ExamService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/exam")
public class ExamController {

    private final ExamService service;

    public ExamController(ExamService service) {
        this.service = service;
    }

    @GetMapping
    public List<Exam> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Exam create(@RequestBody Exam item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
