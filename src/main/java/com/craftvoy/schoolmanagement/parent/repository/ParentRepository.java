package com.craftvoy.schoolmanagement.parent.repository;

import com.craftvoy.schoolmanagement.parent.entity.Parent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParentRepository
        extends JpaRepository<Parent, Long> {
}
