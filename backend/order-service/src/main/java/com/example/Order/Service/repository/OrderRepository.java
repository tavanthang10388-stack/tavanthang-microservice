package com.example.Order.Service.repository;

import com.example.Order.Service.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByTableId(Long tableId);
    List<Order> findByStatus(String status);
    List<Order> findByTableIdAndStatus(Long tableId, String status);
}
