package com.unifinder.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.unifinder.backend.entity.Stream;
import com.unifinder.backend.service.StreamService;

import java.util.List;

@RestController
@RequestMapping("/stream")
public class StreamController {

    @Autowired
    private final StreamService streamService;

    public StreamController(StreamService streamService) {
        this.streamService = streamService;
    }

    @PostMapping
    public ResponseEntity<Stream> addStream(@RequestBody Stream stream) {
        Stream newStream = streamService.addStream(stream);
        return ResponseEntity.ok(newStream);
    }

    @GetMapping
    public ResponseEntity<List<Stream>> getAllStreams() {
        List<Stream> streams = streamService.getAllStreams();
        return ResponseEntity.ok(streams);
    }
}