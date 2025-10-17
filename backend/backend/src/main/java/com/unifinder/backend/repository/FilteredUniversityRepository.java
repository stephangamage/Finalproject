package com.unifinder.backend.repository;

import com.unifinder.backend.entity.University;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FilteredUniversityRepository extends JpaRepository<University, Integer> {

    @Query(value = "SELECT u.university_name, c.course_name " +
            "FROM university u " +
            "JOIN university_course uc ON u.university_id = uc.university_id " +
            "JOIN course c ON uc.course_id = c.course_id " +
            "JOIN stream_course sc ON c.course_id = sc.course_id " +
            "JOIN stream s ON sc.stream_id = s.stream_id " +
            "JOIN district_course dc ON c.course_id = dc.course_id " +
            "JOIN district d ON dc.district_id = d.district_id " +
            "WHERE s.stream_name = :stream_name AND d.district_name = :district_name AND dc.z_score <= :z_score", nativeQuery = true)
    List<Object[]> findUniversitiesByStreamDistrictAndZScore(@Param("stream_name") String stream_name,
            @Param("district_name") String district_name, @Param("z_score") float z_score);
}