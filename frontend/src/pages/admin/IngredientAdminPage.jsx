import { useEffect, useState } from "react";
import { ingredientService } from "../../services/ingredientService";
import { extractApiError } from "../../utils/errorHelper";

export default function IngredientAdminPage() {
  const [ingredients, setIngredients] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [unit, setUnit] = useState("gram");
  const [stockQuantity, setStockQuantity] = useState("");
  const [minThreshold, setMinThreshold] = useState("200");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadData() {
    try {
      const [ingData, txData] = await Promise.all([
        ingredientService.getAll(),
        ingredientService.getTransactions()
      ]);
      setIngredients(ingData);
      setTransactions(txData);
    } catch (err) {
      setError(extractApiError(err, "Không thể kết nối Inventory Service (Port 8083)."));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setName("");
    setUnit("gram");
    setStockQuantity("");
    setMinThreshold("200");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      name,
      unit,
      stockQuantity: stockQuantity === "" ? null : Number(stockQuantity),
      minThreshold: minThreshold === "" ? null : Number(minThreshold)
    };

    try {
      if (editingId) {
        await ingredientService.update(editingId, payload);
        setSuccess("Cập nhật nguyên liệu thành công!");
      } else {
        await ingredientService.create(payload);
        setSuccess("Thêm nguyên liệu thành công!");
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Lỗi khi lưu nguyên liệu"));
    }
  }

  function handleEdit(ing) {
    setEditingId(ing.id);
    setName(ing.name || "");
    setUnit(ing.unit || "gram");
    setStockQuantity(ing.stockQuantity ?? "");
    setMinThreshold(ing.minThreshold ?? "");
    setError("");
    setSuccess("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa nguyên liệu này?")) return;
    setError("");
    setSuccess("");
    try {
      await ingredientService.remove(id);
      setSuccess("Đã xóa nguyên liệu!");
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Không thể xóa nguyên liệu"));
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: "1.5rem" }}>Quản lý kho nguyên liệu</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Tự động trừ tồn kho khi có đơn hàng mới từ Order Service qua RabbitMQ
          </p>
        </div>
        <button className="btn btn-secondary" onClick={loadData}>🔄 Làm mới</button>
      </div>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>
          {editingId ? `Cập nhật nguyên liệu #${editingId}` : "Thêm nguyên liệu mới"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid-4">
            <div className="form-group">
              <label>Tên nguyên liệu *</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Cà phê Robusta" />
            </div>
            <div className="form-group">
              <label>Đơn vị *</label>
              <input className="input" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="gram / ml / miếng" />
            </div>
            <div className="form-group">
              <label>Số lượng tồn *</label>
              <input className="input" type="number" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} placeholder="VD: 3000" />
            </div>
            <div className="form-group">
              <label>Ngưỡng cảnh báo *</label>
              <input className="input" type="number" value={minThreshold} onChange={(e) => setMinThreshold(e.target.value)} placeholder="VD: 300" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">{editingId ? "Lưu cập nhật" : "Thêm nguyên liệu"}</button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>Hủy</button>
            )}
          </div>
        </form>
      </div>

      <div className="card table-wrap" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>Danh sách nguyên liệu tồn kho</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên nguyên liệu</th>
              <th>Tồn kho</th>
              <th>Ngưỡng tối thiểu</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((ing) => (
              <tr key={ing.id}>
                <td>#{ing.id}</td>
                <td><strong>{ing.name}</strong></td>
                <td>{ing.stockQuantity} {ing.unit}</td>
                <td>{ing.minThreshold} {ing.unit}</td>
                <td>
                  <span className={`badge ${ing.lowStock ? "badge-danger" : "badge-success"}`}>
                    {ing.lowStock ? "Sắp hết hàng" : "Đủ nguyên liệu"}
                  </span>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(ing)}>Sửa</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(ing.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card table-wrap">
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>Lịch sử xuất kho tự động (RabbitMQ)</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Mã đơn</th>
              <th>Nguyên liệu</th>
              <th>Thay đổi</th>
              <th>Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>#{tx.id}</td>
                <td>{tx.orderId ? `Đơn #${tx.orderId}` : "-"}</td>
                <td><strong>{tx.ingredientName}</strong></td>
                <td style={{ color: "var(--danger)", fontWeight: 600 }}>{tx.changeQuantity}</td>
                <td>{tx.note}</td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", color: "var(--text-muted)" }}>
                  Chưa có giao dịch xuất kho nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
