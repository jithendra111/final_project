package com.example.demo.service.serviceimple;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.Repository.AdminRepository;
import com.example.demo.Repository.StudentRepository;
import com.example.demo.Repository.TeacherRepository;
import com.example.demo.dto.LoginRequestDTO;
import com.example.demo.dto.LoginResponseDTO;
import com.example.demo.models.Admin;
import com.example.demo.models.Student;
import com.example.demo.models.Teacher;
import com.example.demo.security.JwtTokenProvider;
import com.example.demo.service.LoginService;

@Service
public class LoginServiceImpl implements LoginService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Override
    public LoginResponseDTO login(LoginRequestDTO request) {
        String email = request.getEmail();
        String password = request.getPassword();
        String reqRole = request.getRole();

        boolean checkAdmin = reqRole == null || "admin".equalsIgnoreCase(reqRole);
        boolean checkUser = reqRole == null || "user".equalsIgnoreCase(reqRole);

        // 1. Check Admin
        if (checkAdmin) {
            Admin admin = adminRepository.findByEmail(email).orElse(null);
            if (admin != null) {
                if (passwordEncoder.matches(password, admin.getPassword())) {
                    String token = jwtTokenProvider.generateToken(admin.getEmail(), "Admin", admin.getAdminId(), admin.getFullName());
                    return new LoginResponseDTO(
                            true,
                            "Admin Login Successful",
                            admin.getAdminId(),
                            admin.getFullName(),
                            admin.getEmail(),
                            "admin",
                            admin.getPhone(),
                            "Administration",
                            token
                    );
                } else {
                    return new LoginResponseDTO(false, "Invalid email or password.", null, null, null, null, null, null, null);
                }
            }
        }

        if (checkUser) {
            // 2. Check Student
            Student student = studentRepository.findByEmail(email).orElse(null);
            if (student != null) {
                if (passwordEncoder.matches(password, student.getPassword())) {
                    String token = jwtTokenProvider.generateToken(student.getEmail(), "Student", student.getStudentId(), student.getFullName());
                    return new LoginResponseDTO(
                            true,
                            "Login Successful",
                            student.getStudentId(),
                            student.getFullName(),
                            student.getEmail(),
                            "student",
                            student.getPhone(),
                            student.getBatch(),
                            token
                    );
                } else {
                    return new LoginResponseDTO(false, "Invalid email or password.", null, null, null, null, null, null, null);
                }
            }

            // 3. Check Teacher
            Teacher teacher = teacherRepository.findByEmail(email).orElse(null);
            if (teacher != null) {
                if (passwordEncoder.matches(password, teacher.getPassword())) {
                    if (!"APPROVED".equalsIgnoreCase(teacher.getStatus())) {
                        return new LoginResponseDTO(false, "Your account is pending administrator approval.", null, null, null, null, null, null, null);
                    }
                    String token = jwtTokenProvider.generateToken(teacher.getEmail(), "Teacher", teacher.getTeacherId(), teacher.getFullName());
                    return new LoginResponseDTO(
                            true,
                            "Login Successful",
                            teacher.getTeacherId(),
                            teacher.getFullName(),
                            teacher.getEmail(),
                            "teacher",
                            teacher.getPhone(),
                            teacher.getDepartment(),
                            token
                    );
                } else {
                    return new LoginResponseDTO(false, "Invalid email or password.", null, null, null, null, null, null, null);
                }
            }
        }

        return new LoginResponseDTO(false, "Invalid email or password.", null, null, null, null, null, null, null);
    }
}