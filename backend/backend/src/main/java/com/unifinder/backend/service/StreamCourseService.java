package com.unifinder.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.unifinder.backend.entity.StreamCourse;
import com.unifinder.backend.repository.StreamCourseRepository;

import java.util.List;

@Service
public class StreamCourseService {

    @Autowired
    private final StreamCourseRepository repository;

    public StreamCourseService(StreamCourseRepository repository) {
        this.repository = repository;
    }

    public StreamCourse addStreamCourse(StreamCourse streamCourse) {
        return repository.save(streamCourse);
    }

    public List<StreamCourse> getAllStreamCourses() {
        return repository.findAll();
    }
}