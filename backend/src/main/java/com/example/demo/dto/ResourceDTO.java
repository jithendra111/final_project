package com.example.demo.dto;

public class ResourceDTO {
    private String name;
    private String type;
    private String action;

    public ResourceDTO() {
    }

    public ResourceDTO(String name, String type, String action) {
        this.name = name;
        this.type = type;
        this.action = action;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }
}
