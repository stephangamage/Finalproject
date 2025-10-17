package com.unifinder.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.unifinder.backend.entity.Stream;
import com.unifinder.backend.repository.StreamRepository;

import java.util.List;

@Service
public class StreamService {

    @Autowired
    private final StreamRepository repository;

    public StreamService(StreamRepository repository) {
        this.repository = repository;
    }

    public Stream addStream(Stream stream) {
        return repository.save(stream);
    }

    public List<Stream> getAllStreams() {
        return repository.findAll();
    }
}