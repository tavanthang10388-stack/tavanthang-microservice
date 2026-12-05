package com.example.Menu.Service.dto;

import java.time.LocalDateTime;

public record MenuItemResponse(
        Long id,
        String name,
        String description,
        Double price,
        String imageUrl,
        Boolean isAvailable,
        Long categoryId,
        String categoryName,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
