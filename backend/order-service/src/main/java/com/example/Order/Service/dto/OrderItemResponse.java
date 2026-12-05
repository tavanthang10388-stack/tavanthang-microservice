package com.example.Order.Service.dto;

public record OrderItemResponse(
        Long id,
        Long menuItemId,
        String itemName,
        Double unitPrice,
        Integer quantity,
        Double subtotal,
        String note
) {}
