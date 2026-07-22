package com.example.demo.service;

import java.util.List;

import com.example.demo.models.Enrollment;

public interface EnrollmentService {

    Enrollment enrollStudent(Enrollment enrollment);

    List<Enrollment> getAllEnrollments();

    Enrollment getEnrollmentById(Long id);

    List<Enrollment> getEnrollmentsByStudent(Long studentId);

    List<Enrollment> getEnrollmentsByCourse(Long courseId);

    void deleteEnrollment(Long id);

}