package com.example.Order.Service.dto;

public record PaymentCompletedEvent(
        Long paymentId,
        Long orderId,
        Double amount,
        String paymentMethod
) {}
