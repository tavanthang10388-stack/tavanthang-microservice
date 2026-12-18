import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getCurrentUser, MOCK_USERS, switchMockUser } from "../services/authService";

export default function ClientLayout() {
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  function handleRoleChange(e) {
    const updated = switchMockUser(e.target.value);
    setCurrentUser(updated);
  }

  return (
    <div>
      <header className="navbar">
        <NavLink to="/" className="navbar-brand">
          <span>☕</span>
          <span>Lá Cafe &amp; Tea</span>
        </NavLink>
        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Trang chủ
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Thực đơn &amp; Đặt món
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Theo dõi đơn
          </NavLink>
          <select
            className="input"
            style={{ width: "auto", padding: "5px 10px", fontSize: "0.84rem", marginLeft: 8 }}
            value={currentUser.role === "Admin" ? "admin" : currentUser.role === "Staff" ? "staff" : "customer"}
            onChange={handleRoleChange}
            title="Chuyển tài khoản giả lập (Mock Auth)"
          >
            {Object.entries(MOCK_USERS).map(([key, u]) => (
              <option key={key} value={key}>
                👤 {u.role}: {u.username}
              </option>
            ))}
          </select>
          <NavLink to="/admin" className="nav-link admin-pill">
            Trang Quản trị
          </NavLink>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        Hệ thống Quản lý Quán Cà Phê &amp; Trà Sữa – Spring Boot Microservices &amp; ReactJS (Lab 05)
      </footer>
    </div>
  );
}
