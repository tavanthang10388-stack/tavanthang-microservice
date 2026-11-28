package com.example.Order.Service.service;

import com.example.Order.Service.entity.DiningTable;
import com.example.Order.Service.repository.DiningTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DiningTableService {

    private final DiningTableRepository diningTableRepository;

    @Autowired
    public DiningTableService(DiningTableRepository diningTableRepository) {
        this.diningTableRepository = diningTableRepository;
    }

    public List<DiningTable> getAllTables(String status) {
        if (status != null && !status.trim().isEmpty()) {
            return diningTableRepository.findByStatus(status.trim().toUpperCase());
        }
        return diningTableRepository.findAll();
    }

    public Optional<DiningTable> getTableById(Long id) {
        return diningTableRepository.findById(id);
    }

    public DiningTable createTable(DiningTable table) {
        if (diningTableRepository.existsByTableNumber(table.getTableNumber())) {
            throw new RuntimeException("Số bàn '" + table.getTableNumber() + "' đã tồn tại!");
        }
        return diningTableRepository.save(table);
    }

    public DiningTable updateTable(Long id, DiningTable details) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bàn với ID: " + id));

        table.setTableNumber(details.getTableNumber());
        table.setCapacity(details.getCapacity());
        if (details.getStatus() != null) {
            table.setStatus(details.getStatus().toUpperCase());
        }
        return diningTableRepository.save(table);
    }

    public DiningTable updateStatus(Long id, String status) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bàn với ID: " + id));
        table.setStatus(status.toUpperCase());
        return diningTableRepository.save(table);
    }

    public void deleteTable(Long id) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bàn với ID: " + id));
        diningTableRepository.delete(table);
    }
}
