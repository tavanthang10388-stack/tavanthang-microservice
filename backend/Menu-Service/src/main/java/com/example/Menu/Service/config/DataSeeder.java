package com.example.Menu.Service.config;

import com.example.Menu.Service.entity.Category;
import com.example.Menu.Service.entity.MenuItem;
import com.example.Menu.Service.repository.CategoryRepository;
import com.example.Menu.Service.repository.MenuItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;

    public DataSeeder(CategoryRepository categoryRepository, MenuItemRepository menuItemRepository) {
        this.categoryRepository = categoryRepository;
        this.menuItemRepository = menuItemRepository;
    }

    private MenuItem buildItem(String name, String desc, Double price, String imageUrl, Category category) {
        MenuItem item = new MenuItem(name, desc, price, category);
        item.setImageUrl(imageUrl);
        return item;
    }

    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            Category coffee = categoryRepository.save(new Category("Cà phê", "Các loại cà phê truyền thống và pha máy"));
            Category milkTea = categoryRepository.save(new Category("Trà sữa", "Trà sữa đậm vị kết hợp topping"));
            Category fruitTea = categoryRepository.save(new Category("Trà trái cây", "Trà thanh mát cùng trái cây tươi"));
            Category iceBlended = categoryRepository.save(new Category("Đá xay", "Thức uống đá xay mát lạnh"));
            Category pastry = categoryRepository.save(new Category("Bánh ngọt", "Bánh ăn kèm thưởng thức cùng trà và cà phê"));

            if (menuItemRepository.count() == 0) {
                menuItemRepository.saveAll(List.of(
                        buildItem("Cà phê sữa đá", "Cà phê phin đậm đà hòa quyện sữa đặc", 29000.0, "/images/menu/ca-phe-sua-da.svg", coffee),
                        buildItem("Cà phê đen đá", "Cà phê rang xay nguyên chất truyền thống", 25000.0, "/images/menu/ca-phe-den-da.svg", coffee),
                        buildItem("Bạc xỉu", "Nhiều sữa béo ngậy cùng hương cà phê dịu nhẹ", 32000.0, "/images/menu/bac-xiu.svg", coffee),
                        buildItem("Trà sữa trân châu đường đen", "Sữa tươi thanh trùng kết hợp trân châu đường đen dẻo", 45000.0, "/images/menu/tra-sua-tran-chau.svg", milkTea),
                        buildItem("Trà sữa Ô Long nướng", "Hương trà Ô Long rang thơm nồng, ít ngọt", 42000.0, "/images/menu/tra-sua-olong.svg", milkTea),
                        buildItem("Trà đào cam sả", "Trà đen ủ lạnh cùng đào miếng, cam vàng và sả thơm", 45000.0, "/images/menu/tra-dao-cam-sa.svg", fruitTea),
                        buildItem("Trà vải hoa hồng", "Vị vải ngọt thanh hòa quyện hương hoa hồng dịu nhẹ", 42000.0, "/images/menu/tra-vai-hoa-hong.svg", fruitTea),
                        buildItem("Matcha đá xay", "Bột trà xanh Nhật Bản xay mịn cùng kem tươi", 52000.0, "/images/menu/matcha-da-xay.svg", iceBlended),
                        buildItem("Chocolate đá xay", "Socola Bỉ đậm vị phủ lớp kem whipping béo mịn", 52000.0, "/images/menu/chocolate-da-xay.svg", iceBlended),
                        buildItem("Bánh Tiramisu", "Bánh mềm thơm hương cacao và cà phê Espresso", 38000.0, "/images/menu/banh-tiramisu.svg", pastry)
                ));
            }
        }
    }
}
