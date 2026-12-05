package com.example.Order.Service.messaging;

import com.example.Order.Service.config.RabbitMQConfig;
import com.example.Order.Service.dto.EmailMessage;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class EmailProducer {

    private final RabbitTemplate rabbitTemplate;

    public EmailProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendMessage(EmailMessage emailMessage) {
        rabbitTemplate.convertAndSend(RabbitMQConfig.EMAIL_QUEUE, emailMessage);
        System.out.println("Producer - Đã gửi EmailMessage (JSON): " + emailMessage);
    }
}
