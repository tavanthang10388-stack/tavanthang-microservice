import { NavLink, Outlet } from "react-router-dom";
import { getCurrentUser } from "../services/authService";

export default function AdminLayout() {
  const currentUser = getCurrentUser();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">
          <div>☕ Cafe Admin</div>
          <div style={{ fontSize: "0.78rem", fontWeight: 400, color: "#e6d5c5", marginTop: 4 }}>
            👤 {currentUser.fullName} ({currentUser.role})
          </div>
        </div>
        <NavLink to="/admin" end className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          📊 Tổng quan
        </NavLink>
        <NavLink to="/admin/categories" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          📁 Danh mục món
        </NavLink>
        <NavLink to="/admin/menu-items" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          🧋 Thực đơn đồ uống
        </NavLink>
        <NavLink to="/admin/tables" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          🪑 Quản lý bàn
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          🧾 Quản lý đơn hàng
        </NavLink>
        <NavLink to="/admin/ingredients" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          📦 Kho nguyên liệu
        </NavLink>
        <NavLink to="/admin/payments" className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}>
          💳 Thanh toán &amp; Hóa đơn
        </NavLink>
        <div style={{ marginTop: "auto", paddingTop: 20 }}>
          <NavLink to="/" className="admin-nav-link" style={{ background: "rgba(255,255,255,0.1)" }}>
            ← Về trang Khách hàng
          </NavLink>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
