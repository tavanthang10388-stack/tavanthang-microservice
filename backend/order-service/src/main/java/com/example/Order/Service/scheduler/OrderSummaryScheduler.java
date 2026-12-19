package com.example.Order.Service.scheduler;

import com.example.Order.Service.repository.OrderRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class OrderSummaryScheduler {

    private static final Logger log = LoggerFactory.getLogger(OrderSummaryScheduler.class);
    private final OrderRepository orderRepository;

    public OrderSummaryScheduler(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    // [TAC VU DINH KY - @SCHEDULED] Chay moi 5 phut thong ke don chua hoan tat & ghi log SLF4J
    @Scheduled(fixedRate = 300000)
    public void reportPendingOrders() {
        int pendingCount = orderRepository.findByStatus("PENDING").size();
        int processingCount = orderRepository.findByStatus("PROCESSING").size();
        if (pendingCount > 0 || processingCount > 0) {
            log.info("[Scheduler] Thống kê đơn chưa hoàn tất: {} chờ xác nhận, {} đang pha chế.", pendingCount, processingCount);
        }
    }
}
