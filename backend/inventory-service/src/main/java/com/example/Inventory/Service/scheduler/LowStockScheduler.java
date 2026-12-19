package com.example.Inventory.Service.scheduler;

import com.example.Inventory.Service.entity.Ingredient;
import com.example.Inventory.Service.repository.IngredientRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class LowStockScheduler {

    private static final Logger log = LoggerFactory.getLogger(LowStockScheduler.class);
    private final IngredientRepository ingredientRepository;

    public LowStockScheduler(IngredientRepository ingredientRepository) {
        this.ingredientRepository = ingredientRepository;
    }

    // [TAC VU DINH KY - @SCHEDULED] Chay moi 5 phut canh bao nguyen lieu sap het & ghi log SLF4J
    @Scheduled(fixedRate = 300000)
    public void checkLowStockIngredients() {
        List<Ingredient> lowStock = ingredientRepository.findAll().stream()
                .filter(i -> i.getStockQuantity() <= i.getMinThreshold())
                .toList();
        if (!lowStock.isEmpty()) {
            String names = lowStock.stream().map(ing -> ing.getName()).reduce((a, b) -> a + ", " + b).orElse("");
            log.warn("[Scheduler] Cảnh báo {} nguyên liệu sắp hết hàng: {}", lowStock.size(), names);
        }
    }
}
