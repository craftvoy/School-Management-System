
package com.craftvoy.schoolmanagement.attendance.repository;

import com.craftvoy.schoolmanagement.attendance.entity.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface AttendanceRecordRepository
        extends JpaRepository<AttendanceRecord, Long> {

    List<AttendanceRecord> findByAttendanceDate(LocalDate attendanceDate);

    List<AttendanceRecord> findByStudent_StudentId(UUID studentId);

    boolean existsByStudent_StudentIdAndAttendanceDate(
            UUID studentId,
            LocalDate attendanceDate
    );
}
