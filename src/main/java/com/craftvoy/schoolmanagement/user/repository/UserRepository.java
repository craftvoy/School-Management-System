package com.craftvoy.schoolmanagement.user.repository;

import com.craftvoy.schoolmanagement.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByNameIgnoreCase(String name);
}