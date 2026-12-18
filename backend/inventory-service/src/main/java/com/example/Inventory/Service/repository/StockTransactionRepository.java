package com.example.Inventory.Service.repository;

import com.example.Inventory.Service.entity.StockTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StockTransactionRepository extends JpaRepository<StockTransaction, Long> {
    List<StockTransaction> findAllByOrderByIdDesc();
    boolean existsByOrderId(Long orderId);
}
