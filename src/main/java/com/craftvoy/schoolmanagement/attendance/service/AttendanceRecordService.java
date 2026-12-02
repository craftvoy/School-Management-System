
package com.craftvoy.schoolmanagement.attendance.service;

import com.craftvoy.schoolmanagement.attendance.entity.AttendanceRecord;
import com.craftvoy.schoolmanagement.attendance.repository.AttendanceRecordRepository;
import com.craftvoy.schoolmanagement.student.entity.Student;
import com.craftvoy.schoolmanagement.student.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class AttendanceRecordService {

    private final AttendanceRecordRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public AttendanceRecordService(
            AttendanceRecordRepository attendanceRepository,
            StudentRepository studentRepository) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    public List<AttendanceRecord> findAll() {
        return attendanceRepository.findAll();
    }

    public List<AttendanceRecord> findByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    public List<AttendanceRecord> findStudentHistory(UUID studentId) {
        return attendanceRepository.findByStudent_StudentId(studentId);
    }

    @Transactional
    public AttendanceRecord save(
            UUID studentId,
            LocalDate attendanceDate,
            String status,
            String description) {

        if (studentId == null) {
            throw new IllegalArgumentException("Student ID is required");
        }

        if (attendanceDate == null) {
            throw new IllegalArgumentException("Attendance date is required");
        }

        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("Attendance status is required");
        }

        String normalizedStatus = status.trim().toUpperCase();

        if (!normalizedStatus.equals("PRESENT")
                && !normalizedStatus.equals("ABSENT")
                && !normalizedStatus.equals("LATE")) {
            throw new IllegalArgumentException(
                    "Status must be PRESENT, ABSENT, or LATE"
            );
        }

        boolean attendanceExists =
                attendanceRepository
                        .existsByStudent_StudentIdAndAttendanceDate(
                                studentId,
                                attendanceDate
                        );

        if (attendanceExists) {
            throw new IllegalArgumentException(
                    "Attendance already exists for this student on this date"
            );
        }

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Student not found with ID: " + studentId
                ));

        AttendanceRecord record = new AttendanceRecord();
        record.setStudent(student);
        record.setAttendanceDate(attendanceDate);
        record.setStatus(normalizedStatus);
        record.setDescription(description);

        return attendanceRepository.save(record);
    }

    @Transactional
    public AttendanceRecord save(AttendanceRecord item) {

        if (item == null) {
            throw new IllegalArgumentException(
                    "Attendance record is required"
            );
        }

        if (item.getStudent() == null
                || item.getStudent().getStudentId() == null) {
            throw new IllegalArgumentException(
                    "Student ID is required"
            );
        }

        return save(
                item.getStudent().getStudentId(),
                item.getAttendanceDate(),
                item.getStatus(),
                item.getDescription()
        );
    }

    public void deleteById(Long id) {
        attendanceRepository.deleteById(id);
    }
}
