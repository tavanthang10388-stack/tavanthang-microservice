package com.example.Payment.Service.dto;

public record OrderDto(
        Long id,
        Long tableId,
        String tableNumber,
        String customerName,
        Double totalAmount,
        String status
) {}
