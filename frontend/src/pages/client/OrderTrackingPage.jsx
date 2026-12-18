import { useEffect, useState } from "react";
import { orderService } from "../../services/orderService";
import { paymentService } from "../../services/paymentService";
import { extractApiError } from "../../utils/errorHelper";
import { getOrderStatusLabel } from "../../utils/statusLabel";

const STATUS_BADGE = {
  PENDING: "badge-warning",
  PROCESSING: "badge-warning",
  COMPLETED: "badge-success",
  CANCELLED: "badge-danger"
};

export default function OrderTrackingPage() {
  const [orders, setOrders] = useState([]);
  const [payingOrderId, setPayingOrderId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  async function handleQuickPay(order) {
    setError("");
    setSuccess("");
    try {
      setPayingOrderId(order.id);
      await paymentService.create({
        orderId: order.id,
        paymentMethod: "BANK_TRANSFER",
        note: "Khách thanh toán qua QR"
      });
      setSuccess(`Thanh toán đơn #${order.id} thành công!`);
      setTimeout(loadOrders, 400);
    } catch (err) {
      setError(extractApiError(err, "Không thể thanh toán đơn hàng (kiểm tra Payment Service 8084)."));
    } finally {
      setPayingOrderId(null);
    }
  }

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
      {success && <div className="alert-success">{success}</div>}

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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTop: "1px solid var(--border)" }}>
              <div>
                <strong>Tổng tiền: </strong>
                <strong className="price">{formatPrice(order.totalAmount)}</strong>
              </div>
              {(order.status === "PENDING" || order.status === "PROCESSING") && (
                <button
                  className="btn btn-primary btn-sm"
                  disabled={payingOrderId === order.id}
                  onClick={() => handleQuickPay(order)}
                >
                  {payingOrderId === order.id ? "Đang xử lý..." : "💳 Thanh toán QR"}
                </button>
              )}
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
