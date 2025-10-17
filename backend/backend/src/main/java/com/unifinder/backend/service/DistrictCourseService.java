package com.unifinder.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.unifinder.backend.entity.DistrictCourse;
import com.unifinder.backend.repository.DistrictCourseRepository;

@Service
public class DistrictCourseService {

    private final DistrictCourseRepository repository;

    @Autowired
    public DistrictCourseService(DistrictCourseRepository repository) {
        this.repository = repository;
    }

    public DistrictCourse addDistrictCourse(DistrictCourse districtCourse) {
        return repository.save(districtCourse);
    }

    public List<DistrictCourse> getAllDistrictCourses() {
        return repository.findAll();
    }
}