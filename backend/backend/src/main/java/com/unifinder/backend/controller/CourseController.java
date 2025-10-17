package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.unifinder.backend.entity.Course;
import com.unifinder.backend.service.CourseService;

import java.util.List;

@RestController
public class CourseController {

    @Autowired
    private CourseService service;

    @PostMapping("/course")
    public Course addCourse(@RequestBody Course course) {
        return service.saveCourse(course);
    }

    // @PostMapping("/addCourses")
    // public List<Course> addCourses(@RequestBody List<Course> courses) {
    // return service.saveCourses(courses);
    // }

    @GetMapping("/courses")
    public List<Course> findAllCourses() {
        return service.getCourses();
    }

    @GetMapping("/course/id/{id}")
    public Course findCourseById(@PathVariable int id) {
        return service.getCourseById(id);
    }

    @GetMapping("/course/name/{name}")
    public Course findCourseByName(@PathVariable String name) {
        return service.getCourseByName(name);
    }

    @PutMapping("/course")
    public Course updateCourse(@RequestBody Course course) {
        return service.updateCourse(course);
    }

    @DeleteMapping("/course/{id}")
    public String deleteCourse(@PathVariable int id) {
        return service.deleteCourse(id);
    }
}
