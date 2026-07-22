package com.example.demo.dto;

import java.util.List;

public class CourseResponseDTO {
    private Long dbId;
    private String id;
    private String title;
    private String description;
    private String category;
    private String difficulty;
    private int lessonsCompleted;
    private int totalLessons;
    private String image;
    private int progress;
    private List<LessonResponseDTO> lessons;

    public CourseResponseDTO() {
    }

    public CourseResponseDTO(Long dbId, String id, String title, String description, String category, String difficulty,
                             int lessonsCompleted, int totalLessons, String image, int progress,
                             List<LessonResponseDTO> lessons) {
        this.dbId = dbId;
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.difficulty = difficulty;
        this.lessonsCompleted = lessonsCompleted;
        this.totalLessons = totalLessons;
        this.image = image;
        this.progress = progress;
        this.lessons = lessons;
    }

    public Long getDbId() {
        return dbId;
    }

    public void setDbId(Long dbId) {
        this.dbId = dbId;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public int getLessonsCompleted() {
        return lessonsCompleted;
    }

    public void setLessonsCompleted(int lessonsCompleted) {
        this.lessonsCompleted = lessonsCompleted;
    }

    public int getTotalLessons() {
        return totalLessons;
    }

    public void setTotalLessons(int totalLessons) {
        this.totalLessons = totalLessons;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public int getProgress() {
        return progress;
    }

    public void setProgress(int progress) {
        this.progress = progress;
    }

    public List<LessonResponseDTO> getLessons() {
        return lessons;
    }

    public void setLessons(List<LessonResponseDTO> lessons) {
        this.lessons = lessons;
    }
}
