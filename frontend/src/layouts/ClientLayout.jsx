import { NavLink, Outlet } from "react-router-dom";

export default function ClientLayout() {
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
          <NavLink to="/admin" className="nav-link admin-pill">
            Trang Quản trị
          </NavLink>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        Hệ thống Quản lý Quán Cà Phê &amp; Trà Sữa – Spring Boot Microservices &amp; ReactJS (Lab 03)
      </footer>
    </div>
  );
}
