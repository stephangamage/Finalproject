package com.unifinder.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "student_result")
public class StudentResult {
    @Id
    private String student_index;
    private String fullname;
    private String stream;
    private String zscore;
    private String district_rank;
    private String island_rank;
    private String subject1;
    private String subject2;
    private String subject3;
}