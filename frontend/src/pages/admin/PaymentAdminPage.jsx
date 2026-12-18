import { useEffect, useState } from "react";
import { orderService } from "../../services/orderService";
import { paymentService } from "../../services/paymentService";
import { extractApiError } from "../../utils/errorHelper";
import { getPaymentMethodLabel, getPaymentStatusLabel } from "../../utils/statusLabel";

export default function PaymentAdminPage() {
  const [payments, setPayments] = useState([]);
  const [unpaidOrders, setUnpaidOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [note, setNote] = useState("");
  const [filterMethod, setFilterMethod] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadData() {
    try {
      const [payData, orderData] = await Promise.all([
        paymentService.getAll(filterMethod),
        orderService.getAll()
      ]);
      setPayments(payData);
      const paidOrderIds = new Set(payData.map((p) => p.orderId));
      setUnpaidOrders(
        orderData.filter(
          (o) => !paidOrderIds.has(o.id) && o.status !== "COMPLETED" && o.status !== "CANCELLED"
        )
      );
    } catch (err) {
      setError(extractApiError(err, "Không thể kết nối Payment Service (Port 8084)."));
    }
  }

  useEffect(() => {
    loadData();
  }, [filterMethod]);

  async function handlePay(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!orderId) {
      setError("Vui lòng chọn đơn hàng cần thanh toán.");
      return;
    }
    try {
      setLoading(true);
      await paymentService.create({
        orderId: Number(orderId),
        paymentMethod,
        note: note.trim()
      });
      setSuccess(`Thanh toán đơn #${orderId} thành công! Order Service sẽ tự cập nhật hoàn thành & giải phóng bàn.`);
      setOrderId("");
      setNote("");
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Thanh toán thất bại"));
    } finally {
      setLoading(false);
    }
  }

  async function handleRefund(id) {
    if (!window.confirm(`Xác nhận hoàn tiền hóa đơn #${id}?`)) return;
    setError("");
    setSuccess("");
    try {
      await paymentService.refund(id);
      setSuccess(`Đã cập nhật hoàn tiền hóa đơn #${id}`);
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Không thể hoàn tiền"));
    }
  }

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Quản lý thanh toán &amp; hóa đơn</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Kiểm tra đơn từ Order Service (RestClient) và gửi sự kiện hoàn tất đơn (RabbitMQ)
          </p>
        </div>
        <button className="btn btn-secondary" onClick={loadData}>🔄 Làm mới</button>
      </div>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>Tạo thanh toán cho đơn hàng</h2>
        <form onSubmit={handlePay}>
          <div className="grid-3">
            <div className="form-group">
              <label>Chọn đơn chưa thanh toán *</label>
              <select className="input" value={orderId} onChange={(e) => setOrderId(e.target.value)}>
                <option value="">-- Chọn đơn hàng --</option>
                {unpaidOrders.map((o) => (
                  <option key={o.id} value={o.id}>
                    Đơn #{o.id} - {o.tableNumber} ({formatPrice(o.totalAmount)})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Phương thức thanh toán *</label>
              <select className="input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="CASH">Tiền mặt</option>
                <option value="BANK_TRANSFER">Chuyển khoản QR</option>
                <option value="E_WALLET">Ví điện tử</option>
              </select>
            </div>
            <div className="form-group">
              <label>Ghi chú</label>
              <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="VD: Khách trả đủ" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Đang xử lý..." : "💳 Xác nhận thanh toán"}
          </button>
        </form>
      </div>

      <div className="card table-wrap">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontSize: "1.1rem" }}>Lịch sử giao dịch thanh toán</h2>
          <select
            className="input"
            style={{ width: "auto" }}
            value={filterMethod}
            onChange={(e) => setFilterMethod(e.target.value)}
          >
            <option value="">Tất cả phương thức</option>
            <option value="CASH">Tiền mặt</option>
            <option value="BANK_TRANSFER">Chuyển khoản QR</option>
            <option value="E_WALLET">Ví điện tử</option>
          </select>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Mã GD</th>
              <th>Đơn hàng</th>
              <th>Bàn</th>
              <th>Số tiền</th>
              <th>Phương thức</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td><strong>Đơn #{p.orderId}</strong></td>
                <td>{p.tableNumber}</td>
                <td><strong className="price">{formatPrice(p.amount)}</strong></td>
                <td>{getPaymentMethodLabel(p.paymentMethod)}</td>
                <td>
                  <span className={`badge ${p.status === "PAID" ? "badge-success" : "badge-danger"}`}>
                    {getPaymentStatusLabel(p.status)}
                  </span>
                </td>
                <td>
                  {p.status === "PAID" && (
                    <button className="btn btn-danger btn-sm" onClick={() => handleRefund(p.id)}>Hoàn tiền</button>
                  )}
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", color: "var(--text-muted)" }}>
                  Chưa có giao dịch thanh toán nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
