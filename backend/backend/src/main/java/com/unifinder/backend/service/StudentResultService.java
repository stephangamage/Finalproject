package com.unifinder.backend.service;

import com.unifinder.backend.entity.StudentResult;
import com.unifinder.backend.repository.StudentResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentResultService {

    private final StudentResultRepository studentResultRepository;

    @Autowired
    public StudentResultService(StudentResultRepository studentResultRepository) {
        this.studentResultRepository = studentResultRepository;
    }

    public StudentResult addStudentResult(StudentResult studentResult) {
        return studentResultRepository.save(studentResult);
    }

    public List<StudentResult> getAllStudentResults() {
        return studentResultRepository.findAll();
    }

    public Optional<StudentResult> findStudentResultByIndex(String index) {
        return studentResultRepository.findById(index);
    }
}