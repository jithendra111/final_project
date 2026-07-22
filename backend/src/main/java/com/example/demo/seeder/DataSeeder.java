package com.example.demo.seeder;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.demo.models.*;
import com.example.demo.Repository.*;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private LessonRepository lessonRepository;

    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Automatically scan and hash any plain text student passwords
        for (Student s : studentRepository.findAll()) {
            boolean modified = false;
            if (s.getBatch() == null || s.getBatch().trim().isEmpty()) {
                s.setBatch("Batch 2026");
                modified = true;
            }
            if (s.getPhone() == null || s.getPhone().trim().isEmpty()) {
                s.setPhone("+91 99999 99999");
                modified = true;
            }
            if (s.getPassword() != null && !s.getPassword().startsWith("$2a$") && !s.getPassword().startsWith("$2b$") && !s.getPassword().startsWith("$2y$")) {
                s.setPassword(passwordEncoder.encode(s.getPassword()));
                modified = true;
            }
            if (modified) {
                studentRepository.save(s);
                System.out.println("Updated and encrypted password for student: " + s.getEmail());
            }
        }

        // Automatically scan and hash any plain text teacher passwords
        for (Teacher t : teacherRepository.findAll()) {
            if (t.getPassword() != null && !t.getPassword().startsWith("$2a$") && !t.getPassword().startsWith("$2b$") && !t.getPassword().startsWith("$2y$")) {
                t.setPassword(passwordEncoder.encode(t.getPassword()));
                teacherRepository.save(t);
                System.out.println("Encrypted plain text password for teacher: " + t.getEmail());
            }
        }

        // Seed Courses & Lessons
        if (courseRepository.count() == 0) {
            // 1. DBMS Course
            Course dbms = new Course();
            dbms.setCourseName("Database Systems");
            dbms.setCourseCode("dbms");
            dbms.setInstructor("Prof. Jithendra Kumar");
            dbms.setDescription("Learn DBMS concepts and practice SQL queries and normalization theories.");
            dbms.setThumbnail("database");
            dbms.setDuration(8);
            dbms = courseRepository.save(dbms);

            Lesson l1 = createLesson(dbms, "1. Introduction", "Database Management System (DBMS) is software used to manage databases. Relational database management systems (RDBMS) store data in tabular format.", "https://www.w3schools.com/html/mov_bbb.mp4", 1);
            Lesson l2 = createLesson(dbms, "2. Functional Dependency", "Functional dependency (FD) is a constraint that specifies the relation of one attribute to another in a database. It is denoted as A -> B.", "https://www.w3schools.com/html/mov_bbb.mp4", 2);
            Lesson l3 = createLesson(dbms, "3. Normal Forms", "Normal forms are guidelines to design databases that prevent redundancies and anomalies. The normal forms include 1NF, 2NF, 3NF, BCNF, 4NF, and 5NF.", "https://www.w3schools.com/html/movie.mp4", 3);
            createLesson(dbms, "4. 1NF", "A relation is in 1NF if all its attributes contain atomic values. No repeating groups are allowed.", "https://www.w3schools.com/html/mov_bbb.mp4", 4);
            createLesson(dbms, "5. 2NF", "A relation is in 2NF if it is in 1NF and no non-prime attribute is partially dependent on any candidate key.", "https://www.w3schools.com/html/mov_bbb.mp4", 5);
            createLesson(dbms, "6. 3NF", "A relation is in 3NF if it is in 2NF and no non-prime attribute is transitively dependent on the primary key.", "https://www.w3schools.com/html/mov_bbb.mp4", 6);
            createLesson(dbms, "7. BCNF", "Boyce-Codd Normal Form is a stronger version of 3NF. A relation is in BCNF if for every functional dependency A -> B, A is a super key.", "https://www.w3schools.com/html/mov_bbb.mp4", 7);

            // Seed DBMS Quizzes
            seedQuiz(l1, "Which normal form eliminates partial dependency?", "1NF", "2NF", "3NF", "BCNF", "2NF");
            seedQuiz(l2, "Which normal form eliminates transitive dependency?", "1NF", "2NF", "3NF", "BCNF", "3NF");
            seedQuiz(l3, "For a relation to be in BCNF, for every functional dependency X -> Y, X must be a:", "Candidate Key", "Super Key", "Primary Key", "Foreign Key", "Super Key");

            // Seed DBMS Assignment
            Assignment assign1 = new Assignment();
            assign1.setTitle("Database Normalization Exercises");
            assign1.setCourse(dbms);
            assign1.setDescription("Practice decomposing relation schemas to 3NF and BCNF. Provide functional dependency justifications.");
            assign1.setDueDate("2026-07-28");
            assign1.setTotalMarks(50);
            assignmentRepository.save(assign1);

            // 2. DSA Course
            Course dsa = new Course();
            dsa.setCourseName("Data Structures & Algorithms");
            dsa.setCourseCode("dsa");
            dsa.setInstructor("Prof. Jithendra Kumar");
            dsa.setDescription("Master arrays, linked lists, trees, graphs, sorting, searching, and algorithmic complexities.");
            dsa.setThumbnail("code-tags");
            dsa.setDuration(6);
            dsa = courseRepository.save(dsa);

            Lesson dl1 = createLesson(dsa, "1. Arrays & Vectors", "Arrays store elements in contiguous memory locations. Vectors are dynamic arrays that grow in size automatically.", "https://www.w3schools.com/html/mov_bbb.mp4", 1);
            Lesson dl2 = createLesson(dsa, "2. Linked Lists", "A linked list is a linear data structure where elements are stored in nodes. Each node contains data and a pointer to the next node.", "https://www.w3schools.com/html/mov_bbb.mp4", 2);
            createLesson(dsa, "3. Trees & BST", "A tree is a hierarchical data structure. Binary Search Trees (BST) maintain sorted ordering for fast lookups.", "https://www.w3schools.com/html/movie.mp4", 3);

            // Seed DSA Quizzes
            seedQuiz(dl1, "Which data structure is Contiguous in memory allocation?", "Linked List", "Stack", "Queue", "Array", "Array");
            seedQuiz(dl2, "What is the worst-case time complexity of searching an element in a singly linked list?", "O(1)", "O(log N)", "O(N)", "O(N log N)", "O(N)");

            // Seed DSA Assignment
            Assignment assign2 = new Assignment();
            assign2.setTitle("BST Implementation Task");
            assign2.setCourse(dsa);
            assign2.setDescription("Write clean recursive methods for BST insertion, deletion, and inorder traversal.");
            assign2.setDueDate("2026-08-02");
            assign2.setTotalMarks(100);
            assignmentRepository.save(assign2);

            // 3. OS Course
            Course os = new Course();
            os.setCourseName("Operating Systems");
            os.setCourseCode("os");
            os.setInstructor("Prof. Jithendra Kumar");
            os.setDescription("Understand process management, CPU scheduling, deadlocks, memory virtualization, and file systems.");
            os.setThumbnail("cpu");
            os.setDuration(5);
            os = courseRepository.save(os);

            createLesson(os, "1. Introduction to OS", "An Operating System manages computer hardware resources and provides common services for computer programs.", "https://www.w3schools.com/html/mov_bbb.mp4", 1);
            createLesson(os, "2. Process Control Block", "PCB is a data structure in OS kernel containing the information needed to manage a particular process.", "https://www.w3schools.com/html/mov_bbb.mp4", 2);

            // 4. ML Course
            Course ml = new Course();
            ml.setCourseName("Machine Learning");
            ml.setCourseCode("ml");
            ml.setInstructor("Prof. Jithendra Kumar");
            ml.setDescription("Introduction to ML algorithms, supervised and unsupervised learning, and model evaluations.");
            ml.setThumbnail("brain");
            ml.setDuration(4);
            ml = courseRepository.save(ml);

            createLesson(ml, "1. Introduction to ML", "ML allows systems to learn from data. Divided into Supervised, Unsupervised, and Reinforcement learning.", "https://www.w3schools.com/html/mov_bbb.mp4", 1);

            System.out.println("Default Courses, Lessons, Quizzes and Assignments seeded successfully!");
        } else {
            // Seed Quizzes if empty
            if (quizRepository.count() == 0) {
                courseRepository.findByCourseCode("dbms").ifPresent(dbms -> {
                    List<Lesson> lessons = lessonRepository.findByCourseCourseId(dbms.getCourseId());
                    if (!lessons.isEmpty()) {
                        Lesson l1 = lessons.get(0);
                        Lesson l2 = lessons.size() > 1 ? lessons.get(1) : l1;
                        Lesson l3 = lessons.size() > 2 ? lessons.get(2) : l1;
                        seedQuiz(l1, "Which normal form eliminates partial dependency?", "1NF", "2NF", "3NF", "BCNF", "2NF");
                        seedQuiz(l2, "Which normal form eliminates transitive dependency?", "1NF", "2NF", "3NF", "BCNF", "3NF");
                        seedQuiz(l3, "For a relation to be in BCNF, for every functional dependency X -> Y, X must be a:", "Candidate Key", "Super Key", "Primary Key", "Foreign Key", "Super Key");
                    }
                });

                courseRepository.findByCourseCode("dsa").ifPresent(dsa -> {
                    List<Lesson> lessons = lessonRepository.findByCourseCourseId(dsa.getCourseId());
                    if (!lessons.isEmpty()) {
                        Lesson dl1 = lessons.get(0);
                        Lesson dl2 = lessons.size() > 1 ? lessons.get(1) : dl1;
                        seedQuiz(dl1, "Which data structure is Contiguous in memory allocation?", "Linked List", "Stack", "Queue", "Array", "Array");
                        seedQuiz(dl2, "What is the worst-case time complexity of searching an element in a singly linked list?", "O(1)", "O(log N)", "O(N)", "O(N log N)", "O(N)");
                    }
                });
                System.out.println("Default Quizzes seeded successfully (courses already existed)!");
            }

            // Seed Assignments if empty
            if (assignmentRepository.count() == 0) {
                courseRepository.findByCourseCode("dbms").ifPresent(dbms -> {
                    Assignment assign1 = new Assignment();
                    assign1.setTitle("Database Normalization Exercises");
                    assign1.setCourse(dbms);
                    assign1.setDescription("Practice decomposing relation schemas to 3NF and BCNF. Provide functional dependency justifications.");
                    assign1.setDueDate("2026-07-28");
                    assign1.setTotalMarks(50);
                    assignmentRepository.save(assign1);
                });

                courseRepository.findByCourseCode("dsa").ifPresent(dsa -> {
                    Assignment assign2 = new Assignment();
                    assign2.setTitle("BST Implementation Task");
                    assign2.setCourse(dsa);
                    assign2.setDescription("Write clean recursive methods for BST insertion, deletion, and inorder traversal.");
                    assign2.setDueDate("2026-08-02");
                    assign2.setTotalMarks(100);
                    assignmentRepository.save(assign2);
                });
                System.out.println("Default Assignments seeded successfully (courses already existed)!");
            }
        }
    }

    private Lesson createLesson(Course course, String title, String content, String videoUrl, int order) {
        Lesson lesson = new Lesson();
        lesson.setCourse(course);
        lesson.setLessonTitle(title);
        lesson.setLessonContent(content);
        lesson.setVideoUrl(videoUrl);
        lesson.setLessonOrder(order);
        return lessonRepository.save(lesson);
    }

    private void seedQuiz(Lesson lesson, String question, String optA, String optB, String optC, String optD, String correct) {
        Quiz quiz = new Quiz();
        quiz.setQuestion(question);
        quiz.setOptionA(optA);
        quiz.setOptionB(optB);
        quiz.setOptionC(optC);
        quiz.setOptionD(optD);
        quiz.setCorrectAnswer(correct);
        quiz.setMarks(10);
        quiz.setLesson(lesson);
        quizRepository.save(quiz);
    }
}
