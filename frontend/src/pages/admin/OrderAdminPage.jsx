import { useEffect, useState } from "react";
import { orderService } from "../../services/orderService";
import { extractApiError } from "../../utils/errorHelper";
import { getOrderStatusLabel } from "../../utils/statusLabel";

const STATUS_BADGE = {
  PENDING: "badge-warning",
  PROCESSING: "badge-warning",
  COMPLETED: "badge-success",
  CANCELLED: "badge-danger"
};

export default function OrderAdminPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadOrders() {
    try {
      const data = await orderService.getAll();
      setOrders([...data].sort((a, b) => b.id - a.id));
    } catch (err) {
      setError(extractApiError(err, "Không thể tải danh sách đơn hàng"));
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleStatusChange(id, newStatus) {
    setError("");
    setSuccess("");
    try {
      await orderService.updateStatus(id, newStatus);
      setSuccess(`Đã cập nhật trạng thái đơn #${id} sang "${getOrderStatusLabel(newStatus)}"`);
      loadOrders();
    } catch (err) {
      setError(extractApiError(err, "Không thể cập nhật trạng thái đơn"));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(`Xóa đơn hàng #${id}?`)) return;
    setError("");
    setSuccess("");
    try {
      await orderService.remove(id);
      setSuccess(`Đã xóa đơn #${id}`);
      loadOrders();
    } catch (err) {
      setError(extractApiError(err, "Không thể xóa đơn hàng"));
    }
  }

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h1 style={{ fontSize: "1.5rem" }}>Quản lý đơn gọi món</h1>
        <button className="btn btn-secondary" onClick={loadOrders}>🔄 Làm mới</button>
      </div>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Bàn</th>
              <th>Khách hàng</th>
              <th>Chi tiết món</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td><strong>#{order.id}</strong></td>
                <td>{order.tableNumber}</td>
                <td>{order.customerName || "Khách lẻ"}</td>
                <td>
                  {order.items?.map((item) => (
                    <div key={item.id} style={{ fontSize: "0.86rem" }}>
                      • {item.itemName} × {item.quantity} ({formatPrice(item.subtotal)})
                    </div>
                  ))}
                </td>
                <td><strong className="price">{formatPrice(order.totalAmount)}</strong></td>
                <td>
                  <span className={`badge ${STATUS_BADGE[order.status] || "badge-neutral"}`}>
                    {getOrderStatusLabel(order.status)}
                  </span>
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <select
                      className="input"
                      style={{ width: "auto", padding: "4px 8px", fontSize: "0.84rem" }}
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="PENDING">Chờ xác nhận</option>
                      <option value="PROCESSING">Đang pha chế</option>
                      <option value="COMPLETED">Hoàn thành</option>
                      <option value="CANCELLED">Đã hủy</option>
                    </select>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(order.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
