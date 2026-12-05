package com.example.Order.Service.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.util.List;

public record OrderRequest(
        @NotNull(message = "Mã bàn không được để trống")
        @Positive(message = "Mã bàn không hợp lệ")
        Long tableId,

        @Size(max = 100, message = "Tên khách hàng tối đa 100 ký tự")
        String customerName,

        @Size(max = 500, message = "Ghi chú đơn hàng tối đa 500 ký tự")
        String note,

        @NotEmpty(message = "Đơn hàng phải có ít nhất 1 món")
        List<@NotNull @Valid OrderItemRequest> items
) {}
