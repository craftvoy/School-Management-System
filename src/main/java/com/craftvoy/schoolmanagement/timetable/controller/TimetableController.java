package com.craftvoy.schoolmanagement.timetable.controller;

import com.craftvoy.schoolmanagement.timetable.entity.Timetable;
import com.craftvoy.schoolmanagement.timetable.service.TimetableService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/timetable")
public class TimetableController {

    private final TimetableService service;

    public TimetableController(TimetableService service) {
        this.service = service;
    }

    @GetMapping
    public List<Timetable> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Timetable create(@RequestBody Timetable item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
