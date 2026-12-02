package com.craftvoy.schoolmanagement.timetable.repository;

import com.craftvoy.schoolmanagement.timetable.entity.Timetable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimetableRepository
        extends JpaRepository<Timetable, Long> {
}
