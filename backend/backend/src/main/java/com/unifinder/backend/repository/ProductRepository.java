package com.unifinder.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.unifinder.backend.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {
    Product findByName(String name);
}
