package com.example.Payment.Service.repository;

import com.example.Payment.Service.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByOrderId(Long orderId);
    boolean existsByOrderId(Long orderId);
    List<Payment> findByPaymentMethodOrderByIdDesc(String paymentMethod);
    List<Payment> findAllByOrderByIdDesc();
}
