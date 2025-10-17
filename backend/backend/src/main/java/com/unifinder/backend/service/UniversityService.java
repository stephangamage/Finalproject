package com.unifinder.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.unifinder.backend.entity.University;
import com.unifinder.backend.repository.UniversityRepository;

import java.util.List;

@Service
public class UniversityService {
    @Autowired
    private UniversityRepository repository;

    public University saveUniversity(University university) {
        return repository.save(university);
    }

    public List<University> saveUniversitys(List<University> universitys) {
        return repository.saveAll(universitys);
    }

    public List<University> getUniversitys() {
        return repository.findAll();
    }

    public University getUniversityById(int id) {
        return repository.findById(id).orElse(null);
    }

    public University getUniversityByName(String name) {
        return repository.findByUniversityName(name);
    }

    public String deleteUniversity(int id) {
        repository.deleteById(id);
        return "university removed !! " + id;
    }

    public University updateUniversity(University university) {
        University existingUniversity = repository.findById(university.getUniversityId()).orElse(null);
        existingUniversity.setUniversityName(university.getUniversityName());
        return repository.save(existingUniversity);
    }

}
