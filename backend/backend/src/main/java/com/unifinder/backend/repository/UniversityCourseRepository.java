package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.unifinder.backend.entity.UniversityCourse;
import com.unifinder.backend.entity.UniversityCourseId;

@Repository
public interface UniversityCourseRepository extends JpaRepository<UniversityCourse, UniversityCourseId> {
}