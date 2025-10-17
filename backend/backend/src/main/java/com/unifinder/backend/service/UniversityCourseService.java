package com.unifinder.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.unifinder.backend.entity.UniversityCourse;
import com.unifinder.backend.repository.UniversityCourseRepository;

import java.util.List;

@Service
public class UniversityCourseService {

    @Autowired
    private final UniversityCourseRepository repository;

    public UniversityCourseService(UniversityCourseRepository repository) {
        this.repository = repository;
    }

    public UniversityCourse addUniversityCourse(UniversityCourse universityCourse) {
        return repository.save(universityCourse);
    }

    public List<UniversityCourse> getAllUniversityCourses() {
        return repository.findAll();
    }
}