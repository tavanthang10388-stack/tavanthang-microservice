package com.example.Order.Service.service;

import com.example.Order.Service.client.MenuClient;
import com.example.Order.Service.dto.MenuItemResponse;
import com.example.Order.Service.dto.OrderItemRequest;
import com.example.Order.Service.dto.OrderItemResponse;
import com.example.Order.Service.dto.OrderPlacedEvent;
import com.example.Order.Service.dto.OrderRequest;
import com.example.Order.Service.dto.OrderResponse;
import com.example.Order.Service.entity.DiningTable;
import com.example.Order.Service.entity.Order;
import com.example.Order.Service.entity.OrderItem;
import com.example.Order.Service.exception.BadRequestException;
import com.example.Order.Service.exception.ResourceNotFoundException;
import com.example.Order.Service.messaging.OrderEventProducer;
import com.example.Order.Service.repository.DiningTableRepository;
import com.example.Order.Service.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final DiningTableRepository diningTableRepository;
    private final MenuClient menuClient;
    private final OrderEventProducer orderEventProducer;

    public OrderService(
            OrderRepository orderRepository,
            DiningTableRepository diningTableRepository,
            MenuClient menuClient,
            OrderEventProducer orderEventProducer
    ) {
        this.orderRepository = orderRepository;
        this.diningTableRepository = diningTableRepository;
        this.menuClient = menuClient;
        this.orderEventProducer = orderEventProducer;
    }

    public MenuItemResponse getMenuItem(Long menuItemId) {
        return menuClient.getById(menuItemId);
    }

    private OrderResponse toResponse(Order order) {
        String tableNumber = diningTableRepository.findById(order.getTableId())
                .map(table -> table.getTableNumber())
                .orElse("Bàn #" + order.getTableId());

        List<OrderItemResponse> itemResponses = order.getOrderItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getId(),
                        item.getMenuItemId(),
                        item.getItemName(),
                        item.getUnitPrice(),
                        item.getQuantity(),
                        item.getSubtotal(),
                        item.getNote()
                ))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getTableId(),
                tableNumber,
                order.getCustomerName(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getNote(),
                order.getCreatedAt(),
                order.getUpdatedAt(),
                itemResponses
        );
    }

    public List<OrderResponse> getAllOrders(Long tableId, String status) {
        List<Order> orders;
        if (tableId != null && status != null && !status.trim().isEmpty()) {
            orders = orderRepository.findByTableIdAndStatus(tableId, status.trim().toUpperCase());
        } else if (tableId != null) {
            orders = orderRepository.findByTableId(tableId);
        } else if (status != null && !status.trim().isEmpty()) {
            orders = orderRepository.findByStatus(status.trim().toUpperCase());
        } else {
            orders = orderRepository.findAll();
        }
        return orders.stream().map(this::toResponse).toList();
    }

    public OrderResponse getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng với ID: " + id));
        return toResponse(order);
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        DiningTable table = diningTableRepository.findById(request.tableId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + request.tableId()));

        Order order = new Order();
        order.setTableId(table.getId());
        order.setCustomerName(request.customerName());
        order.setNote(request.note());
        order.setStatus("PENDING");

        double total = populateOrderItems(order, request.items());
        order.setTotalAmount(total);

        table.setStatus("OCCUPIED");
        diningTableRepository.save(table);

        Order saved = orderRepository.save(order);

        // [BAT DONG BO - RABBITMQ] Gui su kien order.created sang Inventory Service de tru kho tu dong
        try {
            List<OrderPlacedEvent.OrderPlacedItem> eventItems = saved.getOrderItems().stream()
                    .map(i -> new OrderPlacedEvent.OrderPlacedItem(
                            i.getMenuItemId(),
                            i.getItemName(),
                            i.getQuantity()
                    ))
                    .toList();
            orderEventProducer.publishOrderCreated(new OrderPlacedEvent(
                    saved.getId(),
                    table.getTableNumber(),
                    saved.getCustomerName(),
                    eventItems
            ));
        } catch (Exception ex) {
            System.err.println("Không thể gửi sự kiện RabbitMQ order.created: " + ex.getMessage());
        }

        return toResponse(saved);
    }

    @Transactional
    public OrderResponse updateOrder(Long id, OrderRequest request) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng với ID: " + id));

        DiningTable table = diningTableRepository.findById(request.tableId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + request.tableId()));

        order.setTableId(table.getId());
        order.setCustomerName(request.customerName());
        order.setNote(request.note());

        order.getOrderItems().clear();
        double total = populateOrderItems(order, request.items());
        order.setTotalAmount(total);

        return toResponse(orderRepository.save(order));
    }

    private double populateOrderItems(Order order, List<OrderItemRequest> itemRequests) {
        double total = 0.0;
        for (OrderItemRequest itemReq : itemRequests) {
            // [DONG BO - RESTCLIENT] Goi Menu Service (8081) kiem tra mon con phuc vu & lay don gia
            MenuItemResponse menuItem = menuClient.getById(itemReq.menuItemId());
            if (menuItem == null) {
                throw new ResourceNotFoundException("Không tìm thấy món với ID: " + itemReq.menuItemId());
            }
            if (Boolean.FALSE.equals(menuItem.isAvailable())) {
                throw new BadRequestException("Món '" + menuItem.name() + "' hiện đang tạm hết hàng");
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setMenuItemId(menuItem.id());
            orderItem.setItemName(menuItem.name());
            orderItem.setUnitPrice(menuItem.price());
            orderItem.setQuantity(itemReq.quantity());
            orderItem.setNote(itemReq.note());

            double subtotal = menuItem.price() * itemReq.quantity();
            orderItem.setSubtotal(subtotal);
            order.addOrderItem(orderItem);
            total += subtotal;
        }
        return total;
    }

    @Transactional
    public OrderResponse updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng với ID: " + id));

        String upperStatus = status.trim().toUpperCase();
        order.setStatus(upperStatus);

        if ("COMPLETED".equals(upperStatus) || "CANCELLED".equals(upperStatus)) {
            List<Order> pendingOrders = orderRepository.findByTableIdAndStatus(order.getTableId(), "PENDING");
            List<Order> processingOrders = orderRepository.findByTableIdAndStatus(order.getTableId(), "PROCESSING");
            boolean hasOtherActive = pendingOrders.stream().anyMatch(o -> !o.getId().equals(order.getId()))
                    || processingOrders.stream().anyMatch(o -> !o.getId().equals(order.getId()));
            if (!hasOtherActive) {
                diningTableRepository.findById(order.getTableId()).ifPresent(t -> {
                    t.setStatus("AVAILABLE");
                    diningTableRepository.save(t);
                });
            }
        }

        return toResponse(orderRepository.save(order));
    }

    public void deleteOrder(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng với ID: " + id));
        orderRepository.delete(order);
    }
}
