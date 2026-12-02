package com.craftvoy.schoolmanagement.staff.controller;

import com.craftvoy.schoolmanagement.staff.entity.StaffMember;
import com.craftvoy.schoolmanagement.staff.service.StaffMemberService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/staff")
public class StaffMemberController {

    private final StaffMemberService service;

    public StaffMemberController(StaffMemberService service) {
        this.service = service;
    }

    @GetMapping
    public List<StaffMember> getAll() {
        return service.findAll();
    }

    @PostMapping
    public StaffMember create(@RequestBody StaffMember item) {
        return service.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteById(id);
    }
}
