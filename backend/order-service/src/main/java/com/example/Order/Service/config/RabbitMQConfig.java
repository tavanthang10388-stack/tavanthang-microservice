package com.example.Order.Service.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    // Câu C: Queue mô phỏng gửi Email (Default Exchange)
    public static final String EMAIL_QUEUE = "email.queue";

    // Câu D: Exchange, Queue và Routing Key cho nghiệp vụ Order -> Inventory
    public static final String ORDER_EXCHANGE = "cafe.order.exchange";
    public static final String INVENTORY_ORDER_QUEUE = "inventory.order.queue";
    public static final String ORDER_CREATED_ROUTING_KEY = "order.created";

    // Lab 05: Exchange, Queue và Routing Key cho nghiệp vụ Payment -> Order
    public static final String PAYMENT_EXCHANGE = "cafe.payment.exchange";
    public static final String ORDER_PAYMENT_QUEUE = "order.payment.queue";
    public static final String PAYMENT_COMPLETED_ROUTING_KEY = "payment.completed";

    @Bean
    public Queue emailQueue() {
        return new Queue(EMAIL_QUEUE, true);
    }

    @Bean
    public DirectExchange orderExchange() {
        return new DirectExchange(ORDER_EXCHANGE, true, false);
    }

    @Bean
    public Queue inventoryOrderQueue() {
        return new Queue(INVENTORY_ORDER_QUEUE, true);
    }

    @Bean
    public Binding inventoryOrderBinding(Queue inventoryOrderQueue, DirectExchange orderExchange) {
        return BindingBuilder.bind(inventoryOrderQueue)
                .to(orderExchange)
                .with(ORDER_CREATED_ROUTING_KEY);
    }

    @Bean
    public DirectExchange paymentExchange() {
        return new DirectExchange(PAYMENT_EXCHANGE, true, false);
    }

    @Bean
    public Queue orderPaymentQueue() {
        return new Queue(ORDER_PAYMENT_QUEUE, true);
    }

    @Bean
    public Binding orderPaymentBinding(Queue orderPaymentQueue, DirectExchange paymentExchange) {
        return BindingBuilder.bind(orderPaymentQueue)
                .to(paymentExchange)
                .with(PAYMENT_COMPLETED_ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}
