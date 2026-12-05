import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categoryService } from "../../services/categoryService";
import { menuItemService } from "../../services/menuItemService";
import MenuItemCard from "../../components/MenuItemCard";

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [cats, items] = await Promise.all([
          categoryService.getAll(true),
          menuItemService.getAll({ isAvailable: true })
        ]);
        setCategories(cats);
        setFeatured(items.slice(0, 4));
      } catch {
        setError("Chưa kết nối được Menu Service (Port 8081). Hãy kiểm tra Backend.");
      }
    }
    loadData();
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Hương vị cà phê nguyên bản &amp; trà sữa tươi mỗi ngày</h1>
        <p>
          Chọn bàn, tùy chỉnh món yêu thích và gửi phiếu gọi món trực tiếp tới quầy pha chế
          thông qua hệ thống Spring Boot Microservices.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
          <Link to="/menu" className="btn btn-primary">
            🧋 Xem thực đơn &amp; Đặt món ngay
          </Link>
          <Link to="/orders" className="btn btn-secondary">
            🧾 Theo dõi đơn hàng
          </Link>
        </div>
      </section>

      {error && <div className="alert-error">{error}</div>}

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: "1.3rem", marginBottom: 14 }}>Danh mục đồ uống</h2>
        <div className="grid-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?categoryId=${cat.id}`}
              className="card"
              style={{ display: "flex", flexDirection: "column", gap: 6 }}
            >
              <strong style={{ fontSize: "1.05rem", color: "var(--primary)" }}>{cat.name}</strong>
              <span style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                {cat.description || "Khám phá các món thuộc danh mục này"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontSize: "1.3rem" }}>Món nổi bật hôm nay</h2>
          <Link to="/menu" style={{ color: "var(--accent)", fontWeight: 600 }}>
            Xem tất cả →
          </Link>
        </div>
        <div className="grid-3">
          {featured.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onAdd={() => {
                window.location.href = `/menu?add=${item.id}`;
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
