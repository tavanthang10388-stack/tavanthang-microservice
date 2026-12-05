package com.example.Inventory.Service.dto;

import java.time.LocalDateTime;

public record IngredientResponse(
        Long id,
        String name,
        String unit,
        Double stockQuantity,
        Double minThreshold,
        boolean lowStock,
        LocalDateTime updatedAt
) {}
