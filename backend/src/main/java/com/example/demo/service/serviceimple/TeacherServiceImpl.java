package com.example.demo.service.serviceimple;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Teacher;
import com.example.demo.Repository.TeacherRepository;
import com.example.demo.service.TeacherService;

@Service
public class TeacherServiceImpl implements TeacherService {

    @Autowired
    private TeacherRepository repository;

    @Autowired
    private com.example.demo.Repository.StudentRepository studentRepository;

    @Autowired
    private com.example.demo.Repository.AdminRepository adminRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public Teacher registerTeacher(Teacher teacher) {
        if (repository.existsByEmail(teacher.getEmail()) 
            || studentRepository.existsByEmail(teacher.getEmail())
            || adminRepository.existsByEmail(teacher.getEmail())) {
            throw new RuntimeException("Email already registered on the platform.");
        }
        teacher.setPassword(passwordEncoder.encode(teacher.getPassword()));
        teacher.setStatus("PENDING");
        return repository.save(teacher);
    }

    @Override
    public List<Teacher> getAllTeachers() {
        return repository.findAll();
    }

    @Override
    public Teacher getTeacherById(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
    }

    @Override
    public Teacher getTeacherByEmail(String email) {

        return repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
    }

    @Override
    public Teacher updateTeacher(Long id, Teacher teacher) {

        Teacher existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        existing.setFullName(teacher.getFullName());
        existing.setPhone(teacher.getPhone());
        existing.setDepartment(teacher.getDepartment());
        existing.setQualification(teacher.getQualification());
        existing.setProfileImage(teacher.getProfileImage());

        return repository.save(existing);
    }

    @Override
    public void deleteTeacher(Long id) {

        Teacher teacher = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        repository.delete(teacher);
    }
}