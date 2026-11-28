package com.example.Menu.Service.service;

import com.example.Menu.Service.entity.Category;
import com.example.Menu.Service.entity.MenuItem;
import com.example.Menu.Service.repository.CategoryRepository;
import com.example.Menu.Service.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final CategoryRepository categoryRepository;

    @Autowired
    public MenuItemService(MenuItemRepository menuItemRepository, CategoryRepository categoryRepository) {
        this.menuItemRepository = menuItemRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<MenuItem> getAllMenuItems(Long categoryId, String search, Boolean isAvailable) {
        if (categoryId != null && isAvailable != null) {
            return menuItemRepository.findByCategoryIdAndIsAvailable(categoryId, isAvailable);
        } else if (categoryId != null) {
            return menuItemRepository.findByCategoryId(categoryId);
        } else if (isAvailable != null) {
            return menuItemRepository.findByIsAvailable(isAvailable);
        } else if (search != null && !search.trim().isEmpty()) {
            return menuItemRepository.findByNameContainingIgnoreCase(search.trim());
        }
        return menuItemRepository.findAll();
    }

    public Optional<MenuItem> getMenuItemById(Long id) {
        return menuItemRepository.findById(id);
    }

    public MenuItem createMenuItem(MenuItem menuItem) {
        if (menuItem.getCategory() != null && menuItem.getCategory().getId() != null) {
            Category category = categoryRepository.findById(menuItem.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy danh mục với ID: " + menuItem.getCategory().getId()));
            menuItem.setCategory(category);
        }
        return menuItemRepository.save(menuItem);
    }

    public MenuItem updateMenuItem(Long id, MenuItem details) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy món với ID: " + id));

        menuItem.setName(details.getName());
        menuItem.setDescription(details.getDescription());
        menuItem.setPrice(details.getPrice());
        menuItem.setImageUrl(details.getImageUrl());
        if (details.getIsAvailable() != null) {
            menuItem.setIsAvailable(details.getIsAvailable());
        }

        if (details.getCategory() != null && details.getCategory().getId() != null) {
            Category category = categoryRepository.findById(details.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy danh mục với ID: " + details.getCategory().getId()));
            menuItem.setCategory(category);
        }

        return menuItemRepository.save(menuItem);
    }

    public MenuItem updateAvailability(Long id, Boolean isAvailable) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy món với ID: " + id));
        menuItem.setIsAvailable(isAvailable);
        return menuItemRepository.save(menuItem);
    }

    public void deleteMenuItem(Long id) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy món với ID: " + id));
        menuItemRepository.delete(menuItem);
    }
}
