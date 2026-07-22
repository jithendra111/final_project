package com.example.demo.service.serviceimple;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Student;
import com.example.demo.Repository.StudentRepository;
import com.example.demo.Repository.TeacherRepository;
import com.example.demo.Repository.AdminRepository;
import com.example.demo.service.StudentService;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public Student registerStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail()) 
            || teacherRepository.existsByEmail(student.getEmail())
            || adminRepository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already registered on the platform.");
        }
        student.setPassword(passwordEncoder.encode(student.getPassword()));
        return studentRepository.save(student);
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

  
    @Override
    public Student getStudentById(Long studentId) {

        return studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found."));
    }

   
    @Override
    public Student getStudentByEmail(String email) {

        return studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found."));
    }

   
    @Override
    public Student updateStudent(Long studentId, Student student) {

        Student existingStudent = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found."));

        existingStudent.setFullName(student.getFullName());
        existingStudent.setPhone(student.getPhone());
        existingStudent.setBatch(student.getBatch());
        existingStudent.setProfileImage(student.getProfileImage());

        return studentRepository.save(existingStudent);
    }

 
    @Override
    public void deleteStudent(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found."));

        studentRepository.delete(student);
    }
}
