import { useEffect, useState } from "react";
import { tableService } from "../../services/tableService";
import { extractApiError } from "../../utils/errorHelper";
import { getTableStatusLabel } from "../../utils/statusLabel";

const STATUS_BADGE = {
  AVAILABLE: "badge-success",
  OCCUPIED: "badge-warning",
  RESERVED: "badge-danger"
};

export default function TableAdminPage() {
  const [tables, setTables] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [tableNumber, setTableNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [status, setStatus] = useState("AVAILABLE");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadTables() {
    try {
      setTables(await tableService.getAll());
    } catch (err) {
      setError(extractApiError(err, "Không thể tải danh sách bàn"));
    }
  }

  useEffect(() => {
    loadTables();
  }, []);

  function resetForm() {
    setEditingId(null);
    setTableNumber("");
    setCapacity("");
    setStatus("AVAILABLE");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    const payload = {
      tableNumber,
      capacity: capacity === "" ? null : Number(capacity),
      status
    };

    try {
      if (editingId) {
        await tableService.update(editingId, payload);
        setSuccess("Cập nhật bàn thành công!");
      } else {
        await tableService.create(payload);
        setSuccess("Thêm bàn thành công!");
      }
      resetForm();
      loadTables();
    } catch (err) {
      setError(extractApiError(err, "Lỗi khi lưu thông tin bàn"));
    }
  }

  function handleEdit(t) {
    setEditingId(t.id);
    setTableNumber(t.tableNumber || "");
    setCapacity(t.capacity ?? "");
    setStatus(t.status || "AVAILABLE");
    setError("");
    setSuccess("");
  }

  async function handleStatusChange(id, newStatus) {
    setError("");
    try {
      await tableService.updateStatus(id, newStatus);
      loadTables();
    } catch (err) {
      setError(extractApiError(err, "Không thể cập nhật trạng thái bàn"));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa bàn này?")) return;
    setError("");
    setSuccess("");
    try {
      await tableService.remove(id);
      setSuccess("Đã xóa bàn!");
      loadTables();
    } catch (err) {
      setError(extractApiError(err, "Không thể xóa bàn"));
    }
  }

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", marginBottom: 16 }}>Quản lý bàn tại quán</h1>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>
          {editingId ? `Cập nhật bàn #${editingId}` : "Thêm bàn mới"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid-3">
            <div className="form-group">
              <label>Số / Tên bàn *</label>
              <input className="input" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} placeholder="VD: Bàn 07" />
            </div>
            <div className="form-group">
              <label>Sức chứa *</label>
              <input className="input" type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="VD: 4" />
            </div>
            <div className="form-group">
              <label>Trạng thái</label>
              <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="AVAILABLE">Trống</option>
                <option value="OCCUPIED">Đang phục vụ</option>
                <option value="RESERVED">Đã đặt trước</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">{editingId ? "Lưu cập nhật" : "Thêm bàn"}</button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>Hủy</button>
            )}
          </div>
        </form>
      </div>

      <div className="card table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Số bàn</th>
              <th>Sức chứa</th>
              <th>Trạng thái</th>
              <th>Đổi nhanh</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((t) => (
              <tr key={t.id}>
                <td>#{t.id}</td>
                <td><strong>{t.tableNumber}</strong></td>
                <td>{t.capacity} chỗ</td>
                <td>
                  <span className={`badge ${STATUS_BADGE[t.status] || "badge-neutral"}`}>{getTableStatusLabel(t.status)}</span>
                </td>
                <td>
                  <select
                    className="input"
                    style={{ width: "auto", padding: "4px 8px", fontSize: "0.84rem" }}
                    value={t.status}
                    onChange={(e) => handleStatusChange(t.id, e.target.value)}
                  >
                    <option value="AVAILABLE">Trống</option>
                    <option value="OCCUPIED">Đang phục vụ</option>
                    <option value="RESERVED">Đã đặt trước</option>
                  </select>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(t)}>Sửa</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
