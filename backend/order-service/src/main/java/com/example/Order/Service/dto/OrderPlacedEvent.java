package com.example.Order.Service.dto;

import java.util.List;

public record OrderPlacedEvent(
        Long orderId,
        String tableNumber,
        String customerName,
        List<OrderPlacedItem> items
) {
    public record OrderPlacedItem(
            Long menuItemId,
            String itemName,
            Integer quantity
    ) {}
}
