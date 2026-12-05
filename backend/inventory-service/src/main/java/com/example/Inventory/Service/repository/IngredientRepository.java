package com.example.Inventory.Service.repository;

import com.example.Inventory.Service.entity.Ingredient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface IngredientRepository extends JpaRepository<Ingredient, Long> {
    boolean existsByName(String name);
    Optional<Ingredient> findFirstByNameContainingIgnoreCase(String keyword);
}
