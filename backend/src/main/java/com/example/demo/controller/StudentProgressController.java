package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.models.StudentProgress;
import com.example.demo.service.StudentProgressService;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins="*")
public class StudentProgressController {

    @Autowired
    private StudentProgressService service;

    @PostMapping
    public StudentProgress save(@RequestBody StudentProgress progress){
        return service.saveProgress(progress);
    }

    @GetMapping
    public List<StudentProgress> getAll(){
        return service.getAllProgress();
    }

    @GetMapping("/{id}")
    public StudentProgress getById(@PathVariable Long id){
        return service.getProgressById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<StudentProgress> getByStudent(@PathVariable Long studentId){
        return service.getProgressByStudent(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<StudentProgress> getByCourse(@PathVariable Long courseId){
        return service.getProgressByCourse(courseId);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id){

        service.deleteProgress(id);

        return "Progress Deleted Successfully";
    }
}