package com.example.Payment.Service.client;

import com.example.Payment.Service.dto.OrderDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class OrderClient {

    private final RestClient restClient;

    public OrderClient(
            RestClient.Builder builder,
            @Value("${services.order.url}") String url
    ) {
        this.restClient = builder
                .baseUrl(url)
                .build();
    }

    public OrderDto getOrderById(Long orderId) {
        return restClient.get()
                .uri("/api/orders/{id}", orderId)
                .retrieve()
                .body(OrderDto.class);
    }
}
