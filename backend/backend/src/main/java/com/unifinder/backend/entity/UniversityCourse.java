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
@Table(name = "university_course")
@IdClass(UniversityCourseId.class)
public class UniversityCourse {

    @Id
    private int course_id;
    @Id
    private int university_id;
}