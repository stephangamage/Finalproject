package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.unifinder.backend.entity.StreamCourse;
import com.unifinder.backend.entity.StreamCourseId;

@Repository
public interface StreamCourseRepository extends JpaRepository<StreamCourse, StreamCourseId> {
}