package com.example.Menu.Service.dto;

import jakarta.validation.constraints.NotNull;

public record AvailabilityRequest(
        @NotNull(message = "Trạng thái phục vụ không được để trống")
        Boolean isAvailable
) {}
