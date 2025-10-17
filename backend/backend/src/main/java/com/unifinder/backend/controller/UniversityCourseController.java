package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.unifinder.backend.entity.UniversityCourse;
import com.unifinder.backend.service.UniversityCourseService;

import java.util.List;

@RestController
@RequestMapping("/universityCourses")
public class UniversityCourseController {

    @Autowired
    private final UniversityCourseService universityCourseService;

    public UniversityCourseController(UniversityCourseService universityCourseService) {
        this.universityCourseService = universityCourseService;
    }

    @PostMapping
    public ResponseEntity<UniversityCourse> addUniversityCourse(@RequestBody UniversityCourse universityCourse) {
        UniversityCourse newUniversityCourse = universityCourseService.addUniversityCourse(universityCourse);
        return ResponseEntity.ok(newUniversityCourse);
    }

    @GetMapping
    public ResponseEntity<List<UniversityCourse>> getAllUniversityCourses() {
        List<UniversityCourse> universityCourses = universityCourseService.getAllUniversityCourses();
        return ResponseEntity.ok(universityCourses);
    }
}