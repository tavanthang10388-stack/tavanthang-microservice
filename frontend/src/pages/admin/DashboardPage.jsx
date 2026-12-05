import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categoryService } from "../../services/categoryService";
import { menuItemService } from "../../services/menuItemService";
import { tableService } from "../../services/tableService";
import { orderService } from "../../services/orderService";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    categories: 0,
    menuItems: 0,
    tables: 0,
    orders: 0,
    revenue: 0
  });
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [cats, items, tbls, ords] = await Promise.all([
          categoryService.getAll(),
          menuItemService.getAll(),
          tableService.getAll(),
          orderService.getAll()
        ]);
        const revenue = ords
          .filter((o) => o.status !== "CANCELLED")
          .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

        setStats({
          categories: cats.length,
          menuItems: items.length,
          tables: tbls.length,
          orders: ords.length,
          revenue
        });
      } catch {
        setError("Một hoặc nhiều Microservices chưa khởi động (8081 / 8082).");
      }
    }
    load();
  }, []);

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div>
      <h1 style={{ fontSize: "1.6rem", marginBottom: 6 }}>Tổng quan quản trị</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 22 }}>
        Thống kê dữ liệu thời gian thực từ Menu Service (8081) và Order Service (8082)
      </p>

      {error && <div className="alert-error">{error}</div>}

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Danh mục</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--primary)" }}>{stats.categories}</div>
          <Link to="/admin/categories" style={{ fontSize: "0.85rem", color: "var(--accent)" }}>Quản lý →</Link>
        </div>
        <div className="card">
          <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Món trong thực đơn</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--primary)" }}>{stats.menuItems}</div>
          <Link to="/admin/menu-items" style={{ fontSize: "0.85rem", color: "var(--accent)" }}>Quản lý →</Link>
        </div>
        <div className="card">
          <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Số bàn</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--primary)" }}>{stats.tables}</div>
          <Link to="/admin/tables" style={{ fontSize: "0.85rem", color: "var(--accent)" }}>Quản lý →</Link>
        </div>
        <div className="card">
          <div style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Tổng đơn hàng</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--primary)" }}>{stats.orders}</div>
          <Link to="/admin/orders" style={{ fontSize: "0.85rem", color: "var(--accent)" }}>Xem đơn →</Link>
        </div>
      </div>

      <div className="card">
        <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Tổng doanh thu tạm tính (không tính đơn hủy)</div>
        <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--accent)", marginTop: 4 }}>
          {formatPrice(stats.revenue)}
        </div>
      </div>
    </div>
  );
}
