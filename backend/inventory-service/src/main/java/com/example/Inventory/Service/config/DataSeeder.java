package com.example.Inventory.Service.config;

import com.example.Inventory.Service.entity.Ingredient;
import com.example.Inventory.Service.repository.IngredientRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final IngredientRepository ingredientRepository;

    public DataSeeder(IngredientRepository ingredientRepository) {
        this.ingredientRepository = ingredientRepository;
    }

    @Override
    public void run(String... args) {
        if (ingredientRepository.count() == 0) {
            ingredientRepository.saveAll(List.of(
                    new Ingredient("Cà phê hạt Arabica", "gram", 5000.0, 500.0),
                    new Ingredient("Sữa đặc", "ml", 4000.0, 400.0),
                    new Ingredient("Sữa tươi thanh trùng", "ml", 6000.0, 600.0),
                    new Ingredient("Trà Ô Long", "gram", 3000.0, 300.0),
                    new Ingredient("Trân châu đường đen", "gram", 3500.0, 400.0),
                    new Ingredient("Đào ngâm", "miếng", 200.0, 20.0),
                    new Ingredient("Bột Matcha Nhật", "gram", 1500.0, 200.0),
                    new Ingredient("Sốt Chocolate", "ml", 2500.0, 300.0)
            ));
        }
    }
}
