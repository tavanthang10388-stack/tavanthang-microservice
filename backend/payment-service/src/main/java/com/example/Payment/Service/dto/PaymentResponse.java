package com.example.Payment.Service.dto;

import java.time.LocalDateTime;

public record PaymentResponse(
        Long id,
        Long orderId,
        String tableNumber,
        Double amount,
        String paymentMethod,
        String status,
        String note,
        LocalDateTime paidAt
) {}
