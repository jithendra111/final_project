package com.example.demo.dto;

import java.util.List;

public class LessonResponseDTO {
    private Long dbId;
    private String id;
    private String courseId;
    private String title;
    private String duration;
    private String videoUrl;
    private boolean completed;
    private String notes;
    private List<ResourceDTO> resources;
    private String description;

    public LessonResponseDTO() {
    }

    public LessonResponseDTO(Long dbId, String id, String courseId, String title, String duration, String videoUrl,
                             boolean completed, String notes, List<ResourceDTO> resources, String description) {
        this.dbId = dbId;
        this.id = id;
        this.courseId = courseId;
        this.title = title;
        this.duration = duration;
        this.videoUrl = videoUrl;
        this.completed = completed;
        this.notes = notes;
        this.resources = resources;
        this.description = description;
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

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public List<ResourceDTO> getResources() {
        return resources;
    }

    public void setResources(List<ResourceDTO> resources) {
        this.resources = resources;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
