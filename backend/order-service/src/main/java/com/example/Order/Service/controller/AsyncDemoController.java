package com.example.Order.Service.controller;

import com.example.Order.Service.dto.EmailMessage;
import com.example.Order.Service.messaging.EmailProducer;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/demo")
public class AsyncDemoController {

    private final EmailProducer emailProducer;

    public AsyncDemoController(EmailProducer emailProducer) {
        this.emailProducer = emailProducer;
    }

    // [DEMO BAT DONG BO - RABBITMQ] Nhan request (~1s) roi day EmailMessage vao email.queue xu ly duoi nen (khong gui mail that)
    @PostMapping("/order")
    public String createDemoOrder(@Valid @RequestBody(required = false) EmailMessage request) throws InterruptedException {
        System.out.println("Bắt đầu đặt hàng");
        System.out.println("Request Thread: " + Thread.currentThread().getName());
        Thread.sleep(1000); // Mô phỏng xử lý đơn hàng
        System.out.println("Lưu đơn hàng thành công");

        EmailMessage message = request != null ? request : new EmailMessage(
                "khachhang@lacafe.vn",
                "Xác nhận đơn gọi món",
                "Đơn gọi món của bạn đang được quầy pha chế xử lý."
        );
        emailProducer.sendMessage(message);

        System.out.println("Trả Response cho Client");
        return "Đặt hàng thành công";
    }
}
