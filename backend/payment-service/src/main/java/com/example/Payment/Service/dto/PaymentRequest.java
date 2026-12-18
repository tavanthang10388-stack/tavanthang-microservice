package com.example.Payment.Service.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record PaymentRequest(
        @NotNull(message = "Mã đơn hàng không được để trống")
        @Positive(message = "Mã đơn hàng phải lớn hơn 0")
        Long orderId,

        @NotBlank(message = "Phương thức thanh toán không được để trống")
        String paymentMethod,

        @Size(max = 255, message = "Ghi chú tối đa 255 ký tự")
        String note
) {}
