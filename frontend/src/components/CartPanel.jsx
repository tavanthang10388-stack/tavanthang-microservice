import { getTableStatusLabel } from "../utils/statusLabel";

export default function CartPanel({
  cart,
  tables,
  tableId,
  setTableId,
  customerName,
  setCustomerName,
  orderNote,
  setOrderNote,
  onUpdateQty,
  onUpdateNote,
  onRemove,
  onSubmit,
  loading
}) {
  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="card" style={{ position: "sticky", top: 82 }}>
      <h2 style={{ fontSize: "1.15rem", marginBottom: 14 }}>
        🧾 Phiếu gọi món ({cart.reduce((s, i) => s + i.quantity, 0)})
      </h2>

      <div className="form-group">
        <label>Chọn bàn phục vụ *</label>
        <select
          className="input"
          value={tableId}
          onChange={(e) => setTableId(e.target.value)}
        >
          <option value="">-- Chọn bàn --</option>
          {tables.map((t) => (
            <option key={t.id} value={t.id}>
              {t.tableNumber} ({t.capacity} chỗ - {getTableStatusLabel(t.status)})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Tên khách hàng</label>
        <input
          className="input"
          type="text"
          placeholder="VD: Anh Nam / Khách lẻ"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>

      {cart.length === 0 ? (
        <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", padding: "16px 0", textAlign: "center" }}>
          Chưa có món nào được chọn. Hãy chọn đồ uống bên trái.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 280, overflowY: "auto", marginBottom: 14 }}>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                padding: 10,
                borderRadius: 8,
                background: "var(--surface-alt)",
                display: "flex",
                flexDirection: "column",
                gap: 6
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                <strong style={{ fontSize: "0.92rem" }}>{item.name}</strong>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ padding: "2px 7px" }}
                  onClick={() => onRemove(item.id)}
                  title="Xóa món"
                >
                  ✕
                </button>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.86rem", color: "var(--accent)", fontWeight: 600 }}>
                  {formatPrice(item.price * item.quantity)}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span style={{ minWidth: 20, textAlign: "center", fontWeight: 600 }}>
                    {item.quantity}
                  </span>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                className="input"
                style={{ padding: "5px 8px", fontSize: "0.82rem" }}
                type="text"
                placeholder="Ghi chú món (VD: 50% đường, ít đá)"
                value={item.note || ""}
                onChange={(e) => onUpdateNote(item.id, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}

      <div className="form-group">
        <label>Ghi chú đơn hàng</label>
        <input
          className="input"
          type="text"
          placeholder="Ghi chú chung cho quầy pha chế..."
          value={orderNote}
          onChange={(e) => setOrderNote(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
        <span style={{ fontWeight: 600 }}>Tổng tiền dự kiến:</span>
        <span className="price" style={{ fontSize: "1.2rem" }}>{formatPrice(totalAmount)}</span>
      </div>

      <button
        className="btn btn-primary"
        style={{ width: "100%", padding: "11px 16px" }}
        disabled={loading || cart.length === 0}
        onClick={onSubmit}
      >
        {loading ? "Đang gửi đơn..." : "Xác nhận đặt món"}
      </button>
    </div>
  );
}
