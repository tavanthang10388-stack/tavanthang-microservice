import { Navigate, Route, Routes } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout";
import AdminLayout from "../layouts/AdminLayout";
import HomePage from "../pages/client/HomePage";
import MenuListPage from "../pages/client/MenuListPage";
import OrderSuccessPage from "../pages/client/OrderSuccessPage";
import OrderTrackingPage from "../pages/client/OrderTrackingPage";
import DashboardPage from "../pages/admin/DashboardPage";
import CategoryAdminPage from "../pages/admin/CategoryAdminPage";
import MenuItemAdminPage from "../pages/admin/MenuItemAdminPage";
import TableAdminPage from "../pages/admin/TableAdminPage";
import OrderAdminPage from "../pages/admin/OrderAdminPage";
import IngredientAdminPage from "../pages/admin/IngredientAdminPage";
import PaymentAdminPage from "../pages/admin/PaymentAdminPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuListPage />} />
        <Route path="/orders" element={<OrderTrackingPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="categories" element={<CategoryAdminPage />} />
        <Route path="menu-items" element={<MenuItemAdminPage />} />
        <Route path="tables" element={<TableAdminPage />} />
        <Route path="orders" element={<OrderAdminPage />} />
        <Route path="ingredients" element={<IngredientAdminPage />} />
        <Route path="payments" element={<PaymentAdminPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
