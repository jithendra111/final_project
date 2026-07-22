package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Repository.AdminRepository;
import com.example.demo.models.Admin;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminSetupController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/check-setup")
    public ResponseEntity<Map<String, Object>> checkSetup() {
        boolean setupCompleted = adminRepository.count() > 0;
        Map<String, Object> response = new HashMap<>();
        response.put("setupCompleted", setupCompleted);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/setup")
    public ResponseEntity<Map<String, Object>> setupFirstAdmin(@RequestBody Admin admin) {
        Map<String, Object> response = new HashMap<>();
        
        if (adminRepository.count() > 0) {
            response.put("success", false);
            response.put("message", "First administrator setup is already completed. Access denied.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
        }

        if (admin.getEmail() == null || admin.getPassword() == null || admin.getFullName() == null) {
            response.put("success", false);
            response.put("message", "Missing required fields: fullName, email, password.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        adminRepository.save(admin);

        response.put("success", true);
        response.put("message", "First administrator successfully created.");
        return ResponseEntity.ok(response);
    }
}
