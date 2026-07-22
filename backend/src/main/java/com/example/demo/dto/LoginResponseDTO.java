package com.example.demo.dto;

public class LoginResponseDTO {

    private boolean success;
    private String message;
    private Long studentId;
    private String fullName;
    private String email;
    private String role;
    private String phone;
    private String batchOrDepartment;
    private String token;

    public LoginResponseDTO() {
    }

    public LoginResponseDTO(boolean success, String message,
                            Long studentId,
                            String fullName,
                            String email,
                            String role,
                            String phone,
                            String batchOrDepartment) {
        this.success = success;
        this.message = message;
        this.studentId = studentId;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.batchOrDepartment = batchOrDepartment;
    }

    public LoginResponseDTO(boolean success, String message,
                            Long studentId,
                            String fullName,
                            String email,
                            String role,
                            String phone,
                            String batchOrDepartment,
                            String token) {
        this.success = success;
        this.message = message;
        this.studentId = studentId;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.batchOrDepartment = batchOrDepartment;
        this.token = token;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getBatchOrDepartment() {
        return batchOrDepartment;
    }

    public void setBatchOrDepartment(String batchOrDepartment) {
        this.batchOrDepartment = batchOrDepartment;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}