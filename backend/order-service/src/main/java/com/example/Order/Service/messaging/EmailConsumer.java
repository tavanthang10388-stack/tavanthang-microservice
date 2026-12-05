package com.example.Order.Service.messaging;

import com.example.Order.Service.config.RabbitMQConfig;
import com.example.Order.Service.dto.EmailMessage;
import com.example.Order.Service.service.EmailService;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class EmailConsumer {

    private final EmailService emailService;

    public EmailConsumer(EmailService emailService) {
        this.emailService = emailService;
    }

    @RabbitListener(queues = RabbitMQConfig.EMAIL_QUEUE)
    public void receiveMessage(EmailMessage message) throws InterruptedException {
        System.out.println("Consumer - Nhận EmailMessage (JSON): " + message);
        System.out.println("Consumer Thread: " + Thread.currentThread().getName());
        emailService.sendEmail(message);
    }
}
