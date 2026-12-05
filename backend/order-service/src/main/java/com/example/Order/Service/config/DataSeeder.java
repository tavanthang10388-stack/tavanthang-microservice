package com.example.Order.Service.config;

import com.example.Order.Service.entity.DiningTable;
import com.example.Order.Service.repository.DiningTableRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final DiningTableRepository diningTableRepository;

    public DataSeeder(DiningTableRepository diningTableRepository) {
        this.diningTableRepository = diningTableRepository;
    }

    @Override
    public void run(String... args) {
        if (diningTableRepository.count() == 0) {
            diningTableRepository.saveAll(List.of(
                    new DiningTable("Bàn 01", 2, "AVAILABLE"),
                    new DiningTable("Bàn 02", 2, "AVAILABLE"),
                    new DiningTable("Bàn 03", 4, "AVAILABLE"),
                    new DiningTable("Bàn 04", 4, "AVAILABLE"),
                    new DiningTable("Bàn 05", 6, "AVAILABLE"),
                    new DiningTable("Bàn 06", 6, "AVAILABLE"),
                    new DiningTable("Bàn VIP 01", 8, "AVAILABLE"),
                    new DiningTable("Mang đi (Take-away)", 1, "AVAILABLE")
            ));
        }
    }
}
