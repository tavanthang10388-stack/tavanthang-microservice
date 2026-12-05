package com.example.Order.Service.service;

import com.example.Order.Service.dto.DiningTableRequest;
import com.example.Order.Service.dto.DiningTableResponse;
import com.example.Order.Service.entity.DiningTable;
import com.example.Order.Service.exception.BadRequestException;
import com.example.Order.Service.exception.ResourceNotFoundException;
import com.example.Order.Service.repository.DiningTableRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiningTableService {

    private final DiningTableRepository diningTableRepository;

    public DiningTableService(DiningTableRepository diningTableRepository) {
        this.diningTableRepository = diningTableRepository;
    }

    private DiningTableResponse toResponse(DiningTable table) {
        return new DiningTableResponse(
                table.getId(),
                table.getTableNumber(),
                table.getCapacity(),
                table.getStatus(),
                table.getCreatedAt(),
                table.getUpdatedAt()
        );
    }

    public List<DiningTableResponse> getAllTables(String status) {
        List<DiningTable> tables = (status != null && !status.trim().isEmpty())
                ? diningTableRepository.findByStatus(status.trim().toUpperCase())
                : diningTableRepository.findAll();
        return tables.stream().map(this::toResponse).toList();
    }

    public DiningTableResponse getTableById(Long id) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + id));
        return toResponse(table);
    }

    public DiningTableResponse createTable(DiningTableRequest request) {
        String number = request.tableNumber().trim();
        if (diningTableRepository.existsByTableNumber(number)) {
            throw new BadRequestException("Số bàn '" + number + "' đã tồn tại!");
        }
        DiningTable table = new DiningTable();
        table.setTableNumber(number);
        table.setCapacity(request.capacity());
        table.setStatus(request.status() != null && !request.status().trim().isEmpty()
                ? request.status().trim().toUpperCase()
                : "AVAILABLE");
        return toResponse(diningTableRepository.save(table));
    }

    public DiningTableResponse updateTable(Long id, DiningTableRequest request) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + id));

        String number = request.tableNumber().trim();
        if (!table.getTableNumber().equalsIgnoreCase(number)
                && diningTableRepository.existsByTableNumber(number)) {
            throw new BadRequestException("Số bàn '" + number + "' đã tồn tại!");
        }

        table.setTableNumber(number);
        table.setCapacity(request.capacity());
        if (request.status() != null && !request.status().trim().isEmpty()) {
            table.setStatus(request.status().trim().toUpperCase());
        }
        return toResponse(diningTableRepository.save(table));
    }

    public DiningTableResponse updateStatus(Long id, String status) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + id));
        table.setStatus(status.trim().toUpperCase());
        return toResponse(diningTableRepository.save(table));
    }

    public void deleteTable(Long id) {
        DiningTable table = diningTableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy bàn với ID: " + id));
        diningTableRepository.delete(table);
    }
}
