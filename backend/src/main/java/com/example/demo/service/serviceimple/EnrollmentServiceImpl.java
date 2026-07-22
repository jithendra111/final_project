package com.example.demo.service.serviceimple;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Enrollment;
import com.example.demo.Repository.EnrollmentRepository;
import com.example.demo.service.EnrollmentService;

@Service
public class EnrollmentServiceImpl implements EnrollmentService {

    @Autowired
    private EnrollmentRepository repository;

    @Override
    public Enrollment enrollStudent(Enrollment enrollment) {
        return repository.save(enrollment);
    }

    @Override
    public List<Enrollment> getAllEnrollments() {
        return repository.findAll();
    }

    @Override
    public Enrollment getEnrollmentById(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));
    }

    @Override
    public List<Enrollment> getEnrollmentsByStudent(Long studentId) {
        return repository.findByStudentStudentId(studentId);
    }

    @Override
    public List<Enrollment> getEnrollmentsByCourse(Long courseId) {
        return repository.findByCourseCourseId(courseId);
    }

    @Override
    public void deleteEnrollment(Long id) {

        Enrollment enrollment = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        repository.delete(enrollment);
    }
}