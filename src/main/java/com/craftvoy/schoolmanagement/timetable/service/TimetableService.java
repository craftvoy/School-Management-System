package com.craftvoy.schoolmanagement.timetable.service;

import com.craftvoy.schoolmanagement.timetable.entity.Timetable;
import com.craftvoy.schoolmanagement.timetable.repository.TimetableRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TimetableService {

    private final TimetableRepository repository;

    public TimetableService(TimetableRepository repository) {
        this.repository = repository;
    }

    public List<Timetable> findAll() {
        return repository.findAll();
    }

    public Timetable save(Timetable item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
