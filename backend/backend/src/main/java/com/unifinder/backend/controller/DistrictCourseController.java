package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.unifinder.backend.entity.DistrictCourse;
import com.unifinder.backend.service.DistrictCourseService;

import java.util.List;

@RestController
@RequestMapping("/districtCourses")
public class DistrictCourseController {

    private final DistrictCourseService districtCourseService;

    @Autowired
    public DistrictCourseController(DistrictCourseService districtCourseService) {
        this.districtCourseService = districtCourseService;
    }

    @PostMapping
    public ResponseEntity<DistrictCourse> addDistrictCourse(@RequestBody DistrictCourse districtCourse) {
        System.out.println(districtCourse.toString());
        DistrictCourse newDistrictCourse = districtCourseService.addDistrictCourse(districtCourse);
        return ResponseEntity.ok(newDistrictCourse);
    }

    @GetMapping
    public ResponseEntity<List<DistrictCourse>> getAllDistrictCourses() {
        List<DistrictCourse> districtCourses = districtCourseService.getAllDistrictCourses();
        return ResponseEntity.ok(districtCourses);
    }
}