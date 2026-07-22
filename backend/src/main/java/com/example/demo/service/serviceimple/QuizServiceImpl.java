package com.example.demo.service.serviceimple;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.models.Quiz;
import com.example.demo.Repository.QuizRepository;
import com.example.demo.service.QuizService;

@Service
public class QuizServiceImpl implements QuizService {

    @Autowired
    private QuizRepository quizRepository;

    @Override
    public Quiz addQuiz(Quiz quiz) {
        return quizRepository.save(quiz);
    }

    @Override
    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    @Override
    public Quiz getQuizById(Long quizId) {

        return quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found."));
    }

    @Override
    public List<Quiz> getQuizByLesson(Long lessonId) {

        return quizRepository.findByLessonLessonId(lessonId);
    }

    @Override
    public Quiz updateQuiz(Long quizId, Quiz quiz) {

        Quiz existing = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found."));

        existing.setQuestion(quiz.getQuestion());
        existing.setOptionA(quiz.getOptionA());
        existing.setOptionB(quiz.getOptionB());
        existing.setOptionC(quiz.getOptionC());
        existing.setOptionD(quiz.getOptionD());
        existing.setCorrectAnswer(quiz.getCorrectAnswer());
        existing.setMarks(quiz.getMarks());

        return quizRepository.save(existing);
    }

    @Override
    public void deleteQuiz(Long quizId) {

        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new RuntimeException("Quiz not found."));

        quizRepository.delete(quiz);
    }
}
