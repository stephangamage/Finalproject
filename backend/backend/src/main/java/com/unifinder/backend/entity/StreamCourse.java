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
@Table(name = "stream_course")
@IdClass(StreamCourseId.class)
public class StreamCourse {

    @Id
    private int stream_id;

    @Id
    private int course_id;
}