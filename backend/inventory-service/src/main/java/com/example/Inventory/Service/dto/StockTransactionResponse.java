package com.example.Inventory.Service.dto;

import java.time.LocalDateTime;

public record StockTransactionResponse(
        Long id,
        Long orderId,
        Long ingredientId,
        String ingredientName,
        Double changeQuantity,
        String type,
        String note,
        LocalDateTime createdAt
) {}
