import { useEffect, useState } from "react";
import { orderService } from "../../services/orderService";
import { getOrderStatusLabel } from "../../utils/statusLabel";

const STATUS_BADGE = {
  PENDING: "badge-warning",
  PROCESSING: "badge-warning",
  COMPLETED: "badge-success",
  CANCELLED: "badge-danger"
};

export default function OrderTrackingPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  async function loadOrders() {
    try {
      const data = await orderService.getAll();
      setOrders([...data].sort((a, b) => b.id - a.id));
    } catch {
      setError("Không thể kết nối Order Service (Port 8082).");
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Theo dõi đơn gọi món</h1>
          <p style={{ color: "var(--text-muted)" }}>Danh sách phiếu gọi món hiện tại từ Order Service</p>
        </div>
        <button className="btn btn-secondary" onClick={loadOrders}>🔄 Làm mới</button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="grid-2">
        {orders.map((order) => (
          <div key={order.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <strong>Đơn #{order.id} – {order.tableNumber}</strong>
              <span className={`badge ${STATUS_BADGE[order.status] || "badge-neutral"}`}>
                {getOrderStatusLabel(order.status)}
              </span>
            </div>
            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: 8 }}>
              Khách: {order.customerName || "Khách lẻ"} {order.note ? `• Ghi chú: ${order.note}` : ""}
            </p>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 8, marginBottom: 8 }}>
              {order.items?.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 4 }}>
                  <span>
                    {item.itemName} × {item.quantity}
                    {item.note ? <em style={{ color: "var(--text-muted)" }}> ({item.note})</em> : ""}
                  </span>
                  <span>{formatPrice(item.subtotal)}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid var(--border)" }}>
              <strong>Tổng tiền</strong>
              <strong className="price">{formatPrice(order.totalAmount)}</strong>
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && !error && (
        <div className="card" style={{ textAlign: "center", color: "var(--text-muted)" }}>
          Chưa có đơn hàng nào.
        </div>
      )}
    </div>
  );
}
