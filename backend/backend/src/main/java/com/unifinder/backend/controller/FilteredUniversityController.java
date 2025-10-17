package com.unifinder.backend.controller;

import com.unifinder.backend.service.FilteredUniversityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class FilteredUniversityController {
    @Autowired
    private FilteredUniversityService service;

    @GetMapping("/filtereduniversities")
    public List<Map<String, List<String>>> getUniversitiesByStreamDistrictAndZScore(@RequestParam String stream_name,
            @RequestParam String district_name, @RequestParam float z_score) {
        return service.getFilteredUniversities(stream_name, district_name, z_score);
    }
}