package com.example.Order.Service.messaging;

import com.example.Order.Service.config.RabbitMQConfig;
import com.example.Order.Service.dto.OrderResponse;
import com.example.Order.Service.dto.PaymentCompletedEvent;
import com.example.Order.Service.service.OrderService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class PaymentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(PaymentEventConsumer.class);
    private final OrderService orderService;

    public PaymentEventConsumer(OrderService orderService) {
        this.orderService = orderService;
    }

    // [BAT DONG BO - RABBITMQ CONSUMER] Nhan su kien payment.completed -> cap nhat don COMPLETED & giai phong ban
    @RabbitListener(queues = RabbitMQConfig.ORDER_PAYMENT_QUEUE)
    public void handlePaymentCompleted(PaymentCompletedEvent event) {
        if (event == null || event.orderId() == null) {
            log.warn("Nhận sự kiện payment.completed không hợp lệ, bỏ qua.");
            return;
        }
        try {
            OrderResponse current = orderService.getOrderById(event.orderId());
            if ("COMPLETED".equalsIgnoreCase(current.status())) {
                log.info("Đơn #{} đã COMPLETED trước đó (tránh xử lý trùng lặp).", event.orderId());
                return;
            }
            orderService.updateStatus(event.orderId(), "COMPLETED");
            log.info("Đã cập nhật đơn #{} sang COMPLETED sau khi nhận thanh toán #{}.", event.orderId(), event.paymentId());
        } catch (Exception ex) {
            log.error("Lỗi khi xử lý sự kiện payment.completed cho đơn #{}: {}", event.orderId(), ex.getMessage());
        }
    }
}
