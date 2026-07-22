package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Repository.AdminRepository;
import com.example.demo.models.Admin;

@RestController
@RequestMapping("/api/admin/create")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminCreationController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> createAdditionalAdmin(@RequestBody Admin admin) {
        Map<String, Object> response = new HashMap<>();

        if (admin.getEmail() == null || admin.getPassword() == null || admin.getFullName() == null) {
            response.put("success", false);
            response.put("message", "Missing required fields.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        if (adminRepository.existsByEmail(admin.getEmail())) {
            response.put("success", false);
            response.put("message", "Email address is already in use.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        adminRepository.save(admin);

        response.put("success", true);
        response.put("message", "Additional administrator successfully created.");
        return ResponseEntity.ok(response);
    }
}
