package com.example.Inventory.Service.service;

import com.example.Inventory.Service.dto.IngredientRequest;
import com.example.Inventory.Service.dto.IngredientResponse;
import com.example.Inventory.Service.dto.OrderPlacedEvent;
import com.example.Inventory.Service.dto.StockTransactionResponse;
import com.example.Inventory.Service.entity.Ingredient;
import com.example.Inventory.Service.entity.StockTransaction;
import com.example.Inventory.Service.exception.BadRequestException;
import com.example.Inventory.Service.exception.ResourceNotFoundException;
import com.example.Inventory.Service.repository.IngredientRepository;
import com.example.Inventory.Service.repository.StockTransactionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class IngredientService {

    private static final Logger log = LoggerFactory.getLogger(IngredientService.class);
    private final IngredientRepository ingredientRepository;
    private final StockTransactionRepository transactionRepository;

    public IngredientService(
            IngredientRepository ingredientRepository,
            StockTransactionRepository transactionRepository
    ) {
        this.ingredientRepository = ingredientRepository;
        this.transactionRepository = transactionRepository;
    }

    private IngredientResponse toResponse(Ingredient ing) {
        boolean lowStock = ing.getStockQuantity() <= ing.getMinThreshold();
        return new IngredientResponse(
                ing.getId(),
                ing.getName(),
                ing.getUnit(),
                ing.getStockQuantity(),
                ing.getMinThreshold(),
                lowStock,
                ing.getUpdatedAt()
        );
    }

    public List<IngredientResponse> getAll() {
        return ingredientRepository.findAll().stream().map(this::toResponse).toList();
    }

    public IngredientResponse getById(Long id) {
        Ingredient ing = ingredientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy nguyên liệu với ID: " + id));
        return toResponse(ing);
    }

    public IngredientResponse create(IngredientRequest request) {
        String name = request.name().trim();
        if (ingredientRepository.existsByName(name)) {
            throw new BadRequestException("Nguyên liệu '" + name + "' đã tồn tại!");
        }
        Ingredient ing = new Ingredient(name, request.unit().trim(), request.stockQuantity(), request.minThreshold());
        return toResponse(ingredientRepository.save(ing));
    }

    public IngredientResponse update(Long id, IngredientRequest request) {
        Ingredient ing = ingredientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy nguyên liệu với ID: " + id));
        String name = request.name().trim();
        if (!ing.getName().equalsIgnoreCase(name) && ingredientRepository.existsByName(name)) {
            throw new BadRequestException("Nguyên liệu '" + name + "' đã tồn tại!");
        }
        ing.setName(name);
        ing.setUnit(request.unit().trim());
        ing.setStockQuantity(request.stockQuantity());
        ing.setMinThreshold(request.minThreshold());
        return toResponse(ingredientRepository.save(ing));
    }

    public void delete(Long id) {
        Ingredient ing = ingredientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy nguyên liệu với ID: " + id));
        ingredientRepository.delete(ing);
    }

    public List<StockTransactionResponse> getTransactions() {
        return transactionRepository.findAllByOrderByIdDesc().stream()
                .map(t -> new StockTransactionResponse(
                        t.getId(),
                        t.getOrderId(),
                        t.getIngredientId(),
                        t.getIngredientName(),
                        t.getChangeQuantity(),
                        t.getType(),
                        t.getNote(),
                        t.getCreatedAt()
                ))
                .toList();
    }

    @Transactional
    public void processOrderPlaced(OrderPlacedEvent event) {
        if (event == null || event.orderId() == null || event.items() == null || event.items().isEmpty()) {
            log.warn("InventoryConsumer - Dữ liệu OrderPlacedEvent không hợp lệ, bỏ qua.");
            return;
        }

        // [CHONG TRUNG LAP - IDEMPOTENCY] Kiem tra don hang da xuat kho chua truoc khi tru ton kho
        if (transactionRepository.existsByOrderId(event.orderId())) {
            log.info("InventoryConsumer - Đơn #{} đã được xuất kho trước đó, bỏ qua trùng lặp.", event.orderId());
            return;
        }

        for (OrderPlacedEvent.OrderPlacedItem item : event.items()) {
            if (item == null || item.quantity() == null || item.quantity() <= 0) {
                System.err.println("InventoryConsumer - Số lượng món không hợp lệ trong đơn #" + event.orderId());
                continue;
            }

            String keyword = resolveIngredientKeyword(item.itemName());
            Optional<Ingredient> optIng = ingredientRepository.findFirstByNameContainingIgnoreCase(keyword);
            if (optIng.isEmpty()) {
                optIng = ingredientRepository.findAll().stream().findFirst();
            }

            optIng.ifPresent(ing -> {
                double deduct = item.quantity() * 20.0;
                double newStock = Math.max(0.0, ing.getStockQuantity() - deduct);
                ing.setStockQuantity(newStock);
                ingredientRepository.save(ing);

                transactionRepository.save(new StockTransaction(
                        event.orderId(),
                        ing.getId(),
                        ing.getName(),
                        -deduct,
                        "EXPORT",
                        "Xuất kho tự động cho đơn #" + event.orderId() + " (" + item.itemName() + " x" + item.quantity() + ")"
                ));
            });
        }
    }

    private String resolveIngredientKeyword(String itemName) {
        if (itemName == null) return "Cà phê";
        String lower = itemName.toLowerCase();
        if (lower.contains("trà sữa") || lower.contains("ô long")) return "Trà Ô Long";
        if (lower.contains("đào")) return "Đào ngâm";
        if (lower.contains("matcha")) return "Matcha";
        if (lower.contains("chocolate")) return "Chocolate";
        if (lower.contains("bạc xỉu")) return "Sữa đặc";
        return "Cà phê";
    }
}
