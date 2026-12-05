package com.example.Order.Service.dto;

import jakarta.validation.constraints.NotBlank;

public record TableStatusRequest(
        @NotBlank(message = "Trạng thái bàn không được để trống")
        String status
) {}
