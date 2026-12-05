package com.example.Order.Service.controller;

import com.example.Order.Service.dto.DiningTableRequest;
import com.example.Order.Service.dto.DiningTableResponse;
import com.example.Order.Service.dto.TableStatusRequest;
import com.example.Order.Service.service.DiningTableService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tables")
public class DiningTableController {

    private final DiningTableService diningTableService;

    public DiningTableController(DiningTableService diningTableService) {
        this.diningTableService = diningTableService;
    }

    @GetMapping
    public ResponseEntity<List<DiningTableResponse>> getAllTables(
            @RequestParam(name = "status", required = false) String status) {
        return ResponseEntity.ok(diningTableService.getAllTables(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiningTableResponse> getTableById(@PathVariable Long id) {
        return ResponseEntity.ok(diningTableService.getTableById(id));
    }

    @PostMapping
    public ResponseEntity<DiningTableResponse> createTable(@Valid @RequestBody DiningTableRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(diningTableService.createTable(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DiningTableResponse> updateTable(
            @PathVariable Long id,
            @Valid @RequestBody DiningTableRequest request) {
        return ResponseEntity.ok(diningTableService.updateTable(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<DiningTableResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody TableStatusRequest request) {
        return ResponseEntity.ok(diningTableService.updateStatus(id, request.status()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTable(@PathVariable Long id) {
        diningTableService.deleteTable(id);
        return ResponseEntity.noContent().build();
    }
}
