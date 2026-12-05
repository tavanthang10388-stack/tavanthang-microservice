package com.example.Order.Service.dto;

import jakarta.validation.constraints.NotBlank;

public record OrderStatusRequest(
        @NotBlank(message = "Trạng thái đơn hàng không được để trống")
        String status
) {}
