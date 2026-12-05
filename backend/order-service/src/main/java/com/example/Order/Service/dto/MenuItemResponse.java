package com.example.Order.Service.dto;

public record MenuItemResponse(
        Long id,
        String name,
        Double price,
        Boolean isAvailable,
        String categoryName
) {}
