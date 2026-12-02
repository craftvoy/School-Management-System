package com.craftvoy.schoolmanagement.announcement.controller;

import com.craftvoy.schoolmanagement.announcement.entity.Announcement;
import com.craftvoy.schoolmanagement.announcement.service.AnnouncementService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/announcement")
public class AnnouncementController {

    private final AnnouncementService service;

    public AnnouncementController(AnnouncementService service) {
        this.service = service;
    }

    @GetMapping
    public List<Announcement> getAll() {
        return service.findAll();
    }

    @PostMapping
    public Announcement create(@RequestBody Announcement item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
