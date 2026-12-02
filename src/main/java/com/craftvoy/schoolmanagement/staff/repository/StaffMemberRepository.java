package com.craftvoy.schoolmanagement.staff.repository;

import com.craftvoy.schoolmanagement.staff.entity.StaffMember;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StaffMemberRepository
        extends JpaRepository<StaffMember, Long> {
}
