import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">☕ Cafe Admin</div>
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
