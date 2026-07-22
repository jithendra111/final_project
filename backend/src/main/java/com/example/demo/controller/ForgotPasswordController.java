package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Repository.AdminRepository;
import com.example.demo.Repository.StudentRepository;
import com.example.demo.Repository.TeacherRepository;
import com.example.demo.Repository.OtpTokenRepository;
import com.example.demo.models.Admin;
import com.example.demo.models.Student;
import com.example.demo.models.Teacher;
import com.example.demo.models.OtpToken;
import com.example.demo.service.EmailService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class ForgotPasswordController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private OtpTokenRepository otpTokenRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        String email = request.get("email");

        if (email == null || email.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Email address is required.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        boolean userExists = studentRepository.existsByEmail(email) 
                || teacherRepository.existsByEmail(email) 
                || adminRepository.existsByEmail(email);

        if (!userExists) {
            response.put("success", false);
            response.put("message", "No account registered with this email address.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        String otp = String.format("%06d", new Random().nextInt(999999));

        OtpToken otpToken = new OtpToken(email, otp, 5);
        otpTokenRepository.save(otpToken);

        try {
            emailService.sendOtpEmail(email, otp);
            response.put("success", true);
            response.put("message", "A 6-digit verification code has been sent to your email.");
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            response.put("success", false);
            response.put("message", "Failed to send email: " + ex.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, Object>> resetPassword(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();
        String email = request.get("email");
        String otp = request.get("otp");
        String newPassword = request.get("newPassword");

        if (email == null || otp == null || newPassword == null) {
            response.put("success", false);
            response.put("message", "All fields (email, otp, newPassword) are required.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        OtpToken otpToken = otpTokenRepository.findByEmailAndTokenAndUsedFalse(email, otp).orElse(null);
        if (otpToken == null) {
            response.put("success", false);
            response.put("message", "Invalid verification code.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        if (otpToken.isExpired()) {
            response.put("success", false);
            response.put("message", "Verification code has expired.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        String encodedPassword = passwordEncoder.encode(newPassword);

        boolean updated = false;
        Student student = studentRepository.findByEmail(email).orElse(null);
        if (student != null) {
            student.setPassword(encodedPassword);
            studentRepository.save(student);
            updated = true;
        }

        if (!updated) {
            Teacher teacher = teacherRepository.findByEmail(email).orElse(null);
            if (teacher != null) {
                teacher.setPassword(encodedPassword);
                teacherRepository.save(teacher);
                updated = true;
            }
        }

        if (!updated) {
            Admin admin = adminRepository.findByEmail(email).orElse(null);
            if (admin != null) {
                admin.setPassword(encodedPassword);
                adminRepository.save(admin);
                updated = true;
            }
        }

        if (!updated) {
            response.put("success", false);
            response.put("message", "User account not found.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        otpToken.setUsed(true);
        otpTokenRepository.save(otpToken);

        response.put("success", true);
        response.put("message", "Your password has been successfully reset.");
        return ResponseEntity.ok(response);
    }
}
