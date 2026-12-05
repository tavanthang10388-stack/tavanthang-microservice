package com.example.Order.Service.repository;

import com.example.Order.Service.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByTableId(Long tableId);
    List<Order> findByStatus(String status);
    List<Order> findByTableIdAndStatus(Long tableId, String status);
}
