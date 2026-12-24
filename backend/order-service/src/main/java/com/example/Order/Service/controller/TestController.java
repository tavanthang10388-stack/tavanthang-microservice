package com.example.Order.Service.controller;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

@RestController
@RequestMapping("/api/test")
public class TestController {

    private final RestClient restClient;

    public TestController(@LoadBalanced RestClient.Builder builder) {
        this.restClient = builder.build();
    }

    @GetMapping("/menu")
    public String testMenuLoadBalancing() {
        return restClient.get()
                .uri("http://menu-service/api/menu-items/instance")
                .retrieve()
                .body(String.class);
    }
}
