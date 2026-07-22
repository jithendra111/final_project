package com.example.demo.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.models.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

   boolean existsByEmail(String email);

    
    Optional<Student> findByEmail(String email);

}