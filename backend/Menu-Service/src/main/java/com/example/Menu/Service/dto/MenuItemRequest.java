package com.example.Menu.Service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record MenuItemRequest(
        @NotBlank(message = "Tên món không được để trống")
        @Size(max = 150, message = "Tên món tối đa 150 ký tự")
        String name,

        @Size(max = 500, message = "Mô tả tối đa 500 ký tự")
        String description,

        @NotNull(message = "Giá món không được để trống")
        @Positive(message = "Giá món phải lớn hơn 0")
        Double price,

        @Size(max = 500, message = "Đường dẫn hình ảnh tối đa 500 ký tự")
        String imageUrl,

        Boolean isAvailable,

        @NotNull(message = "Danh mục không được để trống")
        @Positive(message = "Mã danh mục không hợp lệ")
        Long categoryId
) {}
