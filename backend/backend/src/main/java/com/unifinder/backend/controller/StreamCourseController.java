package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.unifinder.backend.entity.StreamCourse;
import com.unifinder.backend.service.StreamCourseService;

import java.util.List;

@RestController
@RequestMapping("/streamCourses")
public class StreamCourseController {

    @Autowired
    private final StreamCourseService streamCourseService;

    public StreamCourseController(StreamCourseService streamCourseService) {
        this.streamCourseService = streamCourseService;
    }

    @PostMapping
    public ResponseEntity<StreamCourse> addStreamCourse(@RequestBody StreamCourse streamCourse) {
        StreamCourse newStreamCourse = streamCourseService.addStreamCourse(streamCourse);
        return ResponseEntity.ok(newStreamCourse);
    }

    @GetMapping
    public ResponseEntity<List<StreamCourse>> getAllStreamCourses() {
        List<StreamCourse> streamCourses = streamCourseService.getAllStreamCourses();
        return ResponseEntity.ok(streamCourses);
    }
}