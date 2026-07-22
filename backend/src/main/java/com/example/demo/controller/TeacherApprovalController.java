package com.example.demo.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Repository.TeacherRepository;
import com.example.demo.models.Teacher;

@RestController
@RequestMapping("/api/admin/teachers")
@CrossOrigin(origins = "http://localhost:4200")
@PreAuthorize("hasRole('ADMIN')")
public class TeacherApprovalController {

    @Autowired
    private TeacherRepository teacherRepository;

    @GetMapping("/pending")
    public ResponseEntity<List<Teacher>> getPendingTeachers() {
        List<Teacher> pending = teacherRepository.findAll().stream()
                .filter(t -> "PENDING".equalsIgnoreCase(t.getStatus()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(pending);
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<Map<String, Object>> approveTeacher(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        Teacher teacher = teacherRepository.findById(id).orElse(null);
        if (teacher == null) {
            response.put("success", false);
            response.put("message", "Teacher not found.");
            return ResponseEntity.notFound().build();
        }

        teacher.setStatus("APPROVED");
        teacherRepository.save(teacher);

        response.put("success", true);
        response.put("message", "Teacher successfully approved.");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<Map<String, Object>> rejectTeacher(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        Teacher teacher = teacherRepository.findById(id).orElse(null);
        if (teacher == null) {
            response.put("success", false);
            response.put("message", "Teacher not found.");
            return ResponseEntity.notFound().build();
        }

        teacher.setStatus("REJECTED");
        teacherRepository.save(teacher);

        response.put("success", true);
        response.put("message", "Teacher registration rejected.");
        return ResponseEntity.ok(response);
    }
}
