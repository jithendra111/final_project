package com.example.demo.service;

import java.util.List;

import com.example.demo.models.Quiz;

public interface QuizService {

    Quiz addQuiz(Quiz quiz);

    List<Quiz> getAllQuizzes();

    Quiz getQuizById(Long quizId);

    List<Quiz> getQuizByLesson(Long lessonId);

    Quiz updateQuiz(Long quizId, Quiz quiz);

    void deleteQuiz(Long quizId);

}