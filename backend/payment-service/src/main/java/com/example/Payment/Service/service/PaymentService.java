package com.example.Payment.Service.service;

import com.example.Payment.Service.client.OrderClient;
import com.example.Payment.Service.dto.OrderDto;
import com.example.Payment.Service.dto.PaymentCompletedEvent;
import com.example.Payment.Service.dto.PaymentRequest;
import com.example.Payment.Service.dto.PaymentResponse;
import com.example.Payment.Service.entity.Payment;
import com.example.Payment.Service.exception.BadRequestException;
import com.example.Payment.Service.exception.ResourceNotFoundException;
import com.example.Payment.Service.messaging.PaymentEventProducer;
import com.example.Payment.Service.repository.PaymentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
public class PaymentService {

    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);
    private static final Set<String> VALID_METHODS = Set.of("CASH", "BANK_TRANSFER", "E_WALLET");

    private final PaymentRepository paymentRepository;
    private final OrderClient orderClient;
    private final PaymentEventProducer paymentEventProducer;

    public PaymentService(
            PaymentRepository paymentRepository,
            OrderClient orderClient,
            PaymentEventProducer paymentEventProducer
    ) {
        this.paymentRepository = paymentRepository;
        this.orderClient = orderClient;
        this.paymentEventProducer = paymentEventProducer;
    }

    private PaymentResponse toResponse(Payment p) {
        return new PaymentResponse(
                p.getId(),
                p.getOrderId(),
                p.getTableNumber(),
                p.getAmount(),
                p.getPaymentMethod(),
                p.getStatus(),
                p.getNote(),
                p.getPaidAt()
        );
    }

    public List<PaymentResponse> getAll(String method) {
        List<Payment> payments = (method != null && !method.trim().isEmpty())
                ? paymentRepository.findByPaymentMethodOrderByIdDesc(method.trim().toUpperCase())
                : paymentRepository.findAllByOrderByIdDesc();
        return payments.stream().map(this::toResponse).toList();
    }

    public PaymentResponse getById(Long id) {
        Payment p = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy hóa đơn thanh toán với ID: " + id));
        return toResponse(p);
    }

    @Transactional
    public PaymentResponse createPayment(PaymentRequest request) {
        String method = request.paymentMethod().trim().toUpperCase();
        if (!VALID_METHODS.contains(method)) {
            throw new BadRequestException("Phương thức thanh toán phải là CASH, BANK_TRANSFER hoặc E_WALLET");
        }

        if (paymentRepository.existsByOrderId(request.orderId())) {
            throw new BadRequestException("Đơn hàng #" + request.orderId() + " đã được thanh toán trước đó");
        }

        // [DONG BO - RESTCLIENT] Goi Order Service (8082) kiem tra don hop le & lay tong tien chinh xac
        OrderDto order = orderClient.getOrderById(request.orderId());
        if (order == null) {
            throw new ResourceNotFoundException("Không tìm thấy đơn hàng #" + request.orderId());
        }
        if ("CANCELLED".equalsIgnoreCase(order.status())) {
            throw new BadRequestException("Không thể thanh toán đơn hàng đã bị hủy");
        }
        if ("COMPLETED".equalsIgnoreCase(order.status())) {
            throw new BadRequestException("Đơn hàng #" + request.orderId() + " đã hoàn tất trước đó");
        }
        if (order.totalAmount() == null || order.totalAmount() <= 0) {
            throw new BadRequestException("Tổng tiền đơn hàng không hợp lệ");
        }

        Payment payment = new Payment();
        payment.setOrderId(order.id());
        payment.setTableNumber(order.tableNumber());
        payment.setAmount(order.totalAmount());
        payment.setPaymentMethod(method);
        payment.setStatus("PAID");
        payment.setNote(request.note());

        Payment saved = paymentRepository.save(payment);
        log.info("Đã thanh toán đơn #{} số tiền {} qua {}", saved.getOrderId(), saved.getAmount(), saved.getPaymentMethod());

        // [BAT DONG BO - RABBITMQ] Gui su kien payment.completed de Order Service cap nhat COMPLETED & giai phong ban
        try {
            paymentEventProducer.publishPaymentCompleted(new PaymentCompletedEvent(
                    saved.getId(),
                    saved.getOrderId(),
                    saved.getAmount(),
                    saved.getPaymentMethod()
            ));
        } catch (Exception ex) {
            log.warn("Không thể gửi sự kiện payment.completed qua RabbitMQ: {}", ex.getMessage());
        }

        return toResponse(saved);
    }

    @Transactional
    public PaymentResponse refundPayment(Long id) {
        Payment p = paymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy hóa đơn thanh toán với ID: " + id));
        p.setStatus("REFUNDED");
        return toResponse(paymentRepository.save(p));
    }
}
