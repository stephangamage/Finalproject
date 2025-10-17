package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.unifinder.backend.entity.Stream;

@Repository
public interface StreamRepository extends JpaRepository<Stream, Integer> {
}