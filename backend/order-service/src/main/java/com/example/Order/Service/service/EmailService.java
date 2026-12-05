package com.example.Order.Service.service;

import com.example.Order.Service.dto.EmailMessage;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // @Async - Không cần sử dụng @Async vì RabbitMQ Listener đã xử lý trên luồng riêng
    public void sendEmail(EmailMessage email) throws InterruptedException {
        System.out.println("Bắt đầu gửi Email tới: " + email.to() + " | Tiêu đề: " + email.subject());
        System.out.println("Email Thread: " + Thread.currentThread().getName());
        Thread.sleep(5000);
        System.out.println("Gửi Email thành công tới: " + email.to());
    }
}
