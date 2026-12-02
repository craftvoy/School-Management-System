package com.craftvoy.schoolmanagement.notification.repository;

import com.craftvoy.schoolmanagement.notification.entity.NotificationRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRecordRepository
        extends JpaRepository<NotificationRecord, Long> {
}
