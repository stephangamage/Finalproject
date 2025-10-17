package com.unifinder.backend.controller;

import com.unifinder.backend.entity.StudentResult;
import com.unifinder.backend.service.StudentResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/studentresults")
public class StudentResultController {

    private final StudentResultService studentResultService;

    @Autowired
    public StudentResultController(StudentResultService studentResultService) {
        this.studentResultService = studentResultService;
    }

    @PostMapping
    public StudentResult addStudentResult(@RequestBody StudentResult studentResult) {
        return studentResultService.addStudentResult(studentResult);
    }

    @GetMapping
    public List<StudentResult> getAllStudentResults() {
        return studentResultService.getAllStudentResults();
    }

    @GetMapping("/{index}")
    public Optional<StudentResult> findStudentResultByIndex(@PathVariable String index) {
        return studentResultService.findStudentResultByIndex(index);
    }
}