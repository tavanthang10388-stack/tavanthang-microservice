package com.example.Order.Service.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record DiningTableRequest(
        @NotBlank(message = "Số bàn không được để trống")
        @Size(max = 50, message = "Số bàn tối đa 50 ký tự")
        String tableNumber,

        @NotNull(message = "Sức chứa không được để trống")
        @Min(value = 1, message = "Sức chứa bàn tối thiểu là 1")
        Integer capacity,

        String status
) {}
