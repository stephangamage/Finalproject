package com.unifinder.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.unifinder.backend.entity.District;
import com.unifinder.backend.repository.DistrictRepository;

import java.util.List;

@Service
public class DistrictService {

    @Autowired
    private final DistrictRepository repository;

    public DistrictService(DistrictRepository repository) {
        this.repository = repository;
    }

    public List<District> getAllDistricts() {
        return repository.findAll();
    }
}