package com.example.Order.Service.repository;

import com.example.Order.Service.entity.DiningTable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DiningTableRepository extends JpaRepository<DiningTable, Long> {
    List<DiningTable> findByStatus(String status);
    Optional<DiningTable> findByTableNumber(String tableNumber);
    boolean existsByTableNumber(String tableNumber);
}
