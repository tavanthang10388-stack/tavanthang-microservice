import { Link, useLocation } from "react-router-dom";
import { getOrderStatusLabel } from "../../utils/statusLabel";

export default function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div className="card" style={{ maxWidth: 640, margin: "24px auto", textAlign: "center" }}>
      <div style={{ fontSize: "3rem", marginBottom: 10 }}>✅</div>
      <h1 style={{ fontSize: "1.5rem", marginBottom: 8 }}>Đặt món thành công!</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
        Phiếu gọi món đã được gửi tới quầy pha chế và cập nhật trạng thái bàn.
      </p>

      {order && (
        <div style={{ textAlign: "left", background: "var(--surface-alt)", padding: 16, borderRadius: 10, marginBottom: 20 }}>
          <p><strong>Mã đơn hàng:</strong> #{order.id}</p>
          <p><strong>Bàn:</strong> {order.tableNumber}</p>
          <p><strong>Khách hàng:</strong> {order.customerName || "Khách lẻ"}</p>
          <p><strong>Trạng thái:</strong> <span className="badge badge-warning">{getOrderStatusLabel(order.status)}</span></p>
          <hr style={{ margin: "10px 0", borderColor: "var(--border)" }} />
          {order.items?.map((item) => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.92rem", marginBottom: 4 }}>
              <span>{item.itemName} × {item.quantity}</span>
              <strong>{formatPrice(item.subtotal)}</strong>
            </div>
          ))}
          <hr style={{ margin: "10px 0", borderColor: "var(--border)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.08rem" }}>
            <strong>Tổng cộng:</strong>
            <strong className="price">{formatPrice(order.totalAmount)}</strong>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <Link to="/menu" className="btn btn-primary">Đặt thêm món</Link>
        <Link to="/orders" className="btn btn-secondary">Theo dõi đơn hàng</Link>
      </div>
    </div>
  );
}
