package com.craftvoy.schoolmanagement.announcement.service;

import com.craftvoy.schoolmanagement.announcement.entity.Announcement;
import com.craftvoy.schoolmanagement.announcement.repository.AnnouncementRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AnnouncementService {

    private final AnnouncementRepository repository;

    public AnnouncementService(AnnouncementRepository repository) {
        this.repository = repository;
    }

    public List<Announcement> findAll() {
        return repository.findAll();
    }

    public Announcement save(Announcement item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
