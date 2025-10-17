package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.unifinder.backend.entity.University;
import com.unifinder.backend.service.UniversityService;

import java.util.List;

@RestController
public class UniversityController {

    @Autowired
    private UniversityService service;

    @PostMapping("/university")
    public University addUniversity(@RequestBody University university) {
        return service.saveUniversity(university);
    }

    // @PostMapping("/addUniversitys")
    // public List<University> addUniversitys(@RequestBody List<University>
    // universitys)
    // {
    // return service.saveUniversitys(universitys);
    // }

    @GetMapping("/universitys")
    public List<University> findAllUniversitys() {
        return service.getUniversitys();
    }

    @GetMapping("/university/id/{id}")
    public University findUniversityById(@PathVariable int id) {
        return service.getUniversityById(id);
    }

    @GetMapping("/university/name/{name}")
    public University findUniversityByName(@PathVariable String name) {
        return service.getUniversityByName(name);
    }

    @PutMapping("/university")
    public University updateUniversity(@RequestBody University university) {
        return service.updateUniversity(university);
    }

    @DeleteMapping("/university/{id}")
    public String deleteUniversity(@PathVariable int id) {
        return service.deleteUniversity(id);
    }
}
