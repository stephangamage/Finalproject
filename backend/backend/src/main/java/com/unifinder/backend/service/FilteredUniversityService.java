package com.unifinder.backend.service;

import com.unifinder.backend.repository.FilteredUniversityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class FilteredUniversityService {
    @Autowired
    private FilteredUniversityRepository repository;

    public List<Map<String, List<String>>> getFilteredUniversities(String stream_name, String district_name,
            float z_score) {
        List<Object[]> results = repository.findUniversitiesByStreamDistrictAndZScore(stream_name, district_name,
                z_score);
        Map<String, List<String>> map = new HashMap<>();
        for (Object[] result : results) {
            String universityName = (String) result[0];
            String courseName = (String) result[1];
            map.computeIfAbsent(universityName, k -> new ArrayList<>()).add(courseName);
        }
        List<Map<String, List<String>>> response = new ArrayList<>();
        for (Map.Entry<String, List<String>> entry : map.entrySet()) {
            response.add(Collections.singletonMap(entry.getKey(), entry.getValue()));
        }
        return response;
    }
}