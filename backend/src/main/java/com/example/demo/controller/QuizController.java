package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.models.Quiz;
import com.example.demo.service.QuizService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/quizzes")
@CrossOrigin(origins = "*")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @PostMapping
    public Quiz addQuiz(@Valid @RequestBody Quiz quiz) {
        return quizService.addQuiz(quiz);
    }

    @GetMapping
    public List<Quiz> getAllQuizzes() {
        return quizService.getAllQuizzes();
    }

    @GetMapping("/{id}")
    public Quiz getQuizById(@PathVariable Long id) {
        return quizService.getQuizById(id);
    }

    @GetMapping("/lesson/{lessonId}")
    public List<Quiz> getQuizByLesson(@PathVariable Long lessonId) {
        return quizService.getQuizByLesson(lessonId);
    }

    @PutMapping("/{id}")
    public Quiz updateQuiz(@PathVariable Long id,
                           @Valid @RequestBody Quiz quiz) {
        return quizService.updateQuiz(id, quiz);
    }

    @DeleteMapping("/{id}")
    public String deleteQuiz(@PathVariable Long id) {

        quizService.deleteQuiz(id);

        return "Quiz deleted successfully.";
    }
}