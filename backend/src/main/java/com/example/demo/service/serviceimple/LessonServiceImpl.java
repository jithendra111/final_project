package com.example.demo.service.serviceimple;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Lesson;
import com.example.demo.Repository.LessonRepository;
import com.example.demo.service.LessonService;

@Service
public class LessonServiceImpl implements LessonService {

    @Autowired
    private LessonRepository lessonRepository;

    @Override
    public Lesson addLesson(Lesson lesson) {
        return lessonRepository.save(lesson);
    }

    @Override
    public List<Lesson> getAllLessons() {
        return lessonRepository.findAll();
    }

    @Override
    public Lesson getLessonById(Long lessonId) {

        return lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found."));
    }

    @Override
    public List<Lesson> getLessonsByCourse(Long courseId) {

        return lessonRepository.findByCourseCourseId(courseId);
    }

    @Override
    public Lesson updateLesson(Long lessonId, Lesson lesson) {

        Lesson existing = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found."));

        existing.setLessonTitle(lesson.getLessonTitle());
        existing.setLessonContent(lesson.getLessonContent());
        existing.setVideoUrl(lesson.getVideoUrl());
        existing.setLessonOrder(lesson.getLessonOrder());

        return lessonRepository.save(existing);
    }

    @Override
    public void deleteLesson(Long lessonId) {

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found."));

        lessonRepository.delete(lesson);
    }
}