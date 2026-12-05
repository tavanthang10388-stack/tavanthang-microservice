package com.example.Inventory.Service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record IngredientRequest(
        @NotBlank(message = "Tên nguyên liệu không được để trống")
        @Size(max = 120, message = "Tên nguyên liệu tối đa 120 ký tự")
        String name,

        @NotBlank(message = "Đơn vị tính không được để trống")
        @Size(max = 30, message = "Đơn vị tính tối đa 30 ký tự")
        String unit,

        @NotNull(message = "Số lượng tồn không được để trống")
        @PositiveOrZero(message = "Số lượng tồn phải lớn hơn hoặc bằng 0")
        Double stockQuantity,

        @NotNull(message = "Ngưỡng cảnh báo không được để trống")
        @PositiveOrZero(message = "Ngưỡng cảnh báo phải lớn hơn hoặc bằng 0")
        Double minThreshold
) {}
