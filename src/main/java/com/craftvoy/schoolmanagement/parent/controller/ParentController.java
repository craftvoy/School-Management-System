package com.craftvoy.schoolmanagement.parent.controller;

import com.craftvoy.schoolmanagement.parent.entity.Parent;
import com.craftvoy.schoolmanagement.parent.service.ParentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/parent")
public class ParentController {

    private final ParentService service;

    public ParentController(ParentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Parent> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Parent create(@RequestBody Parent item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
