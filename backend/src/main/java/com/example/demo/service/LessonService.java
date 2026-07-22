package com.example.demo.service;

import java.util.List;

import com.example.demo.models.Lesson;

public interface LessonService {

    Lesson addLesson(Lesson lesson);

    List<Lesson> getAllLessons();

    Lesson getLessonById(Long lessonId);

    List<Lesson> getLessonsByCourse(Long courseId);

    Lesson updateLesson(Long lessonId, Lesson lesson);

    void deleteLesson(Long lessonId);

}
