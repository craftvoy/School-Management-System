package com.craftvoy.schoolmanagement.staff.service;

import com.craftvoy.schoolmanagement.staff.entity.StaffMember;
import com.craftvoy.schoolmanagement.staff.repository.StaffMemberRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StaffMemberService {

    private final StaffMemberRepository repository;

    public StaffMemberService(StaffMemberRepository repository) {
        this.repository = repository;
    }

    public List<StaffMember> findAll() {
        return repository.findAll();
    }

    public StaffMember save(StaffMember item) {
        return repository.save(item);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
