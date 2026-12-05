package com.example.Order.Service.dto;

import java.time.LocalDateTime;

public record DiningTableResponse(
        Long id,
        String tableNumber,
        Integer capacity,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
