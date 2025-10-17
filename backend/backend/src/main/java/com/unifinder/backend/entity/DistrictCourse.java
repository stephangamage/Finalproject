package com.unifinder.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "district_course")
@IdClass(DistrictCourseId.class)
public class DistrictCourse {

    @Id
    private int district_id;

    @Id
    private int course_id;

    private float z_score;
}