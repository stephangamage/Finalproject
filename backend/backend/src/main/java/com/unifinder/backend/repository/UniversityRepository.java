package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.unifinder.backend.entity.University;

public interface UniversityRepository extends JpaRepository<University, Integer> {
    University findByUniversityName(String universityName);
}
