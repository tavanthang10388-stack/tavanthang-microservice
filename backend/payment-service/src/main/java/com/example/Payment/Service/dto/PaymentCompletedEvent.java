package com.example.Payment.Service.dto;

public record PaymentCompletedEvent(
        Long paymentId,
        Long orderId,
        Double amount,
        String paymentMethod
) {}
