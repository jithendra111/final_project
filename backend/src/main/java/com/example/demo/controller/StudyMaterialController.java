package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.models.StudyMaterial;
import com.example.demo.service.StudyMaterialService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/materials")
@CrossOrigin(origins = "*")
public class StudyMaterialController {

    @Autowired
    private StudyMaterialService service;

    @PostMapping
    public StudyMaterial addMaterial(@Valid @RequestBody StudyMaterial material) {
        return service.addMaterial(material);
    }

    @GetMapping
    public List<StudyMaterial> getAllMaterials() {
        return service.getAllMaterials();
    }

    @GetMapping("/{id}")
    public StudyMaterial getMaterialById(@PathVariable Long id) {
        return service.getMaterialById(id);
    }

    @GetMapping("/course/{courseId}")
    public List<StudyMaterial> getMaterialsByCourse(@PathVariable Long courseId) {
        return service.getMaterialsByCourse(courseId);
    }

    @GetMapping("/lesson/{lessonId}")
    public List<StudyMaterial> getMaterialsByLesson(@PathVariable Long lessonId) {
        return service.getMaterialsByLesson(lessonId);
    }

    @PutMapping("/{id}")
    public StudyMaterial updateMaterial(@PathVariable Long id,
                                        @Valid @RequestBody StudyMaterial material) {
        return service.updateMaterial(id, material);
    }

    @DeleteMapping("/{id}")
    public String deleteMaterial(@PathVariable Long id) {
        service.deleteMaterial(id);
        return "Study Material deleted successfully.";
    }
}