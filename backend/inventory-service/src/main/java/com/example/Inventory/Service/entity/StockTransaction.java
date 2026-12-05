package com.example.Inventory.Service.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stock_transactions")
public class StockTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_id")
    private Long orderId;

    @Column(name = "ingredient_id", nullable = false)
    private Long ingredientId;

    @Column(name = "ingredient_name", nullable = false, length = 120)
    private String ingredientName;

    @Column(name = "change_quantity", nullable = false)
    private Double changeQuantity;

    @Column(nullable = false, length = 20)
    private String type; // IMPORT, EXPORT

    @Column(length = 255)
    private String note;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public StockTransaction() {}

    public StockTransaction(Long orderId, Long ingredientId, String ingredientName, Double changeQuantity, String type, String note) {
        this.orderId = orderId;
        this.ingredientId = ingredientId;
        this.ingredientName = ingredientName;
        this.changeQuantity = changeQuantity;
        this.type = type;
        this.note = note;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public Long getOrderId() {
        return orderId;
    }

    public Long getIngredientId() {
        return ingredientId;
    }

    public String getIngredientName() {
        return ingredientName;
    }

    public Double getChangeQuantity() {
        return changeQuantity;
    }

    public String getType() {
        return type;
    }

    public String getNote() {
        return note;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
