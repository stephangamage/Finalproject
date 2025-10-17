package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.unifinder.backend.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Integer> {
    Course findByCourseName(String courseName);
}
