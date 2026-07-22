package com.example.demo.service.serviceimple;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Course;
import com.example.demo.Repository.CourseRepository;
import com.example.demo.service.CourseService;

@Service
public class CourseServiceImple implements CourseService {

    @Autowired
    private CourseRepository courseRepository;

    @Override
    public Course addCourse(Course course) {

        if (courseRepository.existsByCourseCode(course.getCourseCode())) {
            throw new RuntimeException("Course Code already exists.");
        }

        return courseRepository.save(course);
    }

    @Override
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    @Override
    public Course getCourseById(Long courseId) {

        return courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found."));
    }

    @Override
    public Course updateCourse(Long courseId, Course course) {

        Course existing = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found."));

        existing.setCourseName(course.getCourseName());
        existing.setCourseCode(course.getCourseCode());
        existing.setInstructor(course.getInstructor());
        existing.setDescription(course.getDescription());
        existing.setThumbnail(course.getThumbnail());
        existing.setDuration(course.getDuration());

        return courseRepository.save(existing);
    }

    @Override
    public void deleteCourse(Long courseId) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found."));

        courseRepository.delete(course);
    }

}