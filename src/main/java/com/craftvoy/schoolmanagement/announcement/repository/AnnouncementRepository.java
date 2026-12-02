package com.craftvoy.schoolmanagement.announcement.repository;

import com.craftvoy.schoolmanagement.announcement.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnnouncementRepository
        extends JpaRepository<Announcement, Long> {
}
