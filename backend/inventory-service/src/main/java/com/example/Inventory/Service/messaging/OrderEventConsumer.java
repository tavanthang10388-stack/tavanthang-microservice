package com.example.Inventory.Service.messaging;

import com.example.Inventory.Service.config.RabbitMQConfig;
import com.example.Inventory.Service.dto.OrderPlacedEvent;
import com.example.Inventory.Service.service.IngredientService;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class OrderEventConsumer {

    private final IngredientService ingredientService;

    public OrderEventConsumer(IngredientService ingredientService) {
        this.ingredientService = ingredientService;
    }

    // [BAT DONG BO - RABBITMQ CONSUMER] Lang nghe queue inventory.order.queue khi co don hang moi
    @RabbitListener(queues = RabbitMQConfig.INVENTORY_ORDER_QUEUE)
    public void handleOrderCreated(OrderPlacedEvent event) {
        System.out.println("InventoryConsumer - Nhận sự kiện order.created cho đơn #" + (event != null ? event.orderId() : "null"));
        ingredientService.processOrderPlaced(event);
    }
}
