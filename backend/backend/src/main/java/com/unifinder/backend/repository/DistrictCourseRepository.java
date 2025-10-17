package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.unifinder.backend.entity.DistrictCourse;
import com.unifinder.backend.entity.DistrictCourseId;

@Repository
public interface DistrictCourseRepository extends JpaRepository<DistrictCourse, DistrictCourseId> {
}