package com.example.Menu.Service.repository;

import com.example.Menu.Service.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByActive(Boolean active);
    boolean existsByName(String name);
}
