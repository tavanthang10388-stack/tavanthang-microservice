package com.example.Order.Service.service;

import com.example.Order.Service.entity.DiningTable;
import com.example.Order.Service.entity.Order;
import com.example.Order.Service.entity.OrderItem;
import com.example.Order.Service.repository.DiningTableRepository;
import com.example.Order.Service.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final DiningTableRepository diningTableRepository;

    @Autowired
    public OrderService(OrderRepository orderRepository, DiningTableRepository diningTableRepository) {
        this.orderRepository = orderRepository;
        this.diningTableRepository = diningTableRepository;
    }

    public List<Order> getAllOrders(Long tableId, String status) {
        if (tableId != null && status != null) {
            return orderRepository.findByTableIdAndStatus(tableId, status.toUpperCase());
        } else if (tableId != null) {
            return orderRepository.findByTableId(tableId);
        } else if (status != null) {
            return orderRepository.findByStatus(status.toUpperCase());
        }
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    @Transactional
    public Order createOrder(Order order) {
        // Kiểm tra bàn tồn tại
        DiningTable table = diningTableRepository.findById(order.getTableId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bàn với ID: " + order.getTableId()));

        // Tự động tính subtotal cho từng order item và tổng tiền totalAmount
        double total = 0.0;
        if (order.getOrderItems() != null) {
            for (OrderItem item : order.getOrderItems()) {
                item.setOrder(order);
                double subtotal = item.getUnitPrice() * item.getQuantity();
                item.setSubtotal(subtotal);
                total += subtotal;
            }
        }
        order.setTotalAmount(total);

        // Cập nhật trạng thái bàn sang OCCUPIED khi có khách mở đơn
        table.setStatus("OCCUPIED");
        diningTableRepository.save(table);

        return orderRepository.save(order);
    }

    @Transactional
    public Order updateOrder(Long id, Order details) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng với ID: " + id));

        order.setCustomerName(details.getCustomerName());
        order.setNote(details.getNote());
        if (details.getStatus() != null) {
            order.setStatus(details.getStatus().toUpperCase());
        }

        if (details.getOrderItems() != null) {
            order.getOrderItems().clear();
            double total = 0.0;
            for (OrderItem item : details.getOrderItems()) {
                item.setOrder(order);
                double subtotal = item.getUnitPrice() * item.getQuantity();
                item.setSubtotal(subtotal);
                total += subtotal;
                order.getOrderItems().add(item);
            }
            order.setTotalAmount(total);
        }

        return orderRepository.save(order);
    }

    @Transactional
    public Order updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng với ID: " + id));

        String upperStatus = status.toUpperCase();
        order.setStatus(upperStatus);

        // Nếu đơn hàng đã hoàn tất (COMPLETED) hoặc bị hủy (CANCELLED), giải phóng bàn về AVAILABLE nếu không còn đơn đang chạy
        if ("COMPLETED".equals(upperStatus) || "CANCELLED".equals(upperStatus)) {
            List<Order> activeOrders = orderRepository.findByTableIdAndStatus(order.getTableId(), "PENDING");
            if (activeOrders.isEmpty() || (activeOrders.size() == 1 && activeOrders.get(0).getId().equals(order.getId()))) {
                diningTableRepository.findById(order.getTableId()).ifPresent(t -> {
                    t.setStatus("AVAILABLE");
                    diningTableRepository.save(t);
                });
            }
        }

        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng với ID: " + id));
        orderRepository.delete(order);
    }
}
