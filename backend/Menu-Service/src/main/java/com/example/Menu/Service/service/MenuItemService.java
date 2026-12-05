package com.example.Menu.Service.service;

import com.example.Menu.Service.dto.MenuItemRequest;
import com.example.Menu.Service.dto.MenuItemResponse;
import com.example.Menu.Service.entity.Category;
import com.example.Menu.Service.entity.MenuItem;
import com.example.Menu.Service.exception.ResourceNotFoundException;
import com.example.Menu.Service.repository.CategoryRepository;
import com.example.Menu.Service.repository.MenuItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final CategoryRepository categoryRepository;

    public MenuItemService(MenuItemRepository menuItemRepository, CategoryRepository categoryRepository) {
        this.menuItemRepository = menuItemRepository;
        this.categoryRepository = categoryRepository;
    }

    private MenuItemResponse toResponse(MenuItem item) {
        Long categoryId = item.getCategory() != null ? item.getCategory().getId() : null;
        String categoryName = item.getCategory() != null ? item.getCategory().getName() : null;
        return new MenuItemResponse(
                item.getId(),
                item.getName(),
                item.getDescription(),
                item.getPrice(),
                item.getImageUrl(),
                item.getIsAvailable(),
                categoryId,
                categoryName,
                item.getCreatedAt(),
                item.getUpdatedAt()
        );
    }

    public List<MenuItemResponse> getAllMenuItems(Long categoryId, String search, Boolean isAvailable) {
        List<MenuItem> items;
        if (categoryId != null && isAvailable != null) {
            items = menuItemRepository.findByCategoryIdAndIsAvailable(categoryId, isAvailable);
        } else if (categoryId != null) {
            items = menuItemRepository.findByCategoryId(categoryId);
        } else if (isAvailable != null) {
            items = menuItemRepository.findByIsAvailable(isAvailable);
        } else if (search != null && !search.trim().isEmpty()) {
            items = menuItemRepository.findByNameContainingIgnoreCase(search.trim());
        } else {
            items = menuItemRepository.findAll();
        }
        return items.stream().map(this::toResponse).toList();
    }

    public MenuItemResponse getMenuItemById(Long id) {
        MenuItem item = menuItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy món với ID: " + id));
        return toResponse(item);
    }

    public MenuItemResponse createMenuItem(MenuItemRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy danh mục với ID: " + request.categoryId()));

        MenuItem menuItem = new MenuItem();
        menuItem.setName(request.name().trim());
        menuItem.setDescription(request.description());
        menuItem.setPrice(request.price());
        menuItem.setImageUrl(request.imageUrl());
        menuItem.setIsAvailable(request.isAvailable() != null ? request.isAvailable() : true);
        menuItem.setCategory(category);

        return toResponse(menuItemRepository.save(menuItem));
    }

    public MenuItemResponse updateMenuItem(Long id, MenuItemRequest request) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy món với ID: " + id));

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy danh mục với ID: " + request.categoryId()));

        menuItem.setName(request.name().trim());
        menuItem.setDescription(request.description());
        menuItem.setPrice(request.price());
        menuItem.setImageUrl(request.imageUrl());
        if (request.isAvailable() != null) {
            menuItem.setIsAvailable(request.isAvailable());
        }
        menuItem.setCategory(category);

        return toResponse(menuItemRepository.save(menuItem));
    }

    public MenuItemResponse updateAvailability(Long id, Boolean isAvailable) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy món với ID: " + id));
        menuItem.setIsAvailable(isAvailable);
        return toResponse(menuItemRepository.save(menuItem));
    }

    public void deleteMenuItem(Long id) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy món với ID: " + id));
        menuItemRepository.delete(menuItem);
    }
}
