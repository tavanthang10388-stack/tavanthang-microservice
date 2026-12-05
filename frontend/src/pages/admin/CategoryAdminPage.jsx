import { useEffect, useState } from "react";
import { categoryService } from "../../services/categoryService";
import { extractApiError } from "../../utils/errorHelper";

export default function CategoryAdminPage() {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [active, setActive] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCategories() {
    try {
      setCategories(await categoryService.getAll());
    } catch (err) {
      setError(extractApiError(err, "Không thể tải danh mục"));
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function resetForm() {
    setEditingId(null);
    setName("");
    setDescription("");
    setActive(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    const payload = { name, description, active };

    try {
      if (editingId) {
        await categoryService.update(editingId, payload);
        setSuccess("Cập nhật danh mục thành công!");
      } else {
        await categoryService.create(payload);
        setSuccess("Thêm danh mục thành công!");
      }
      resetForm();
      loadCategories();
    } catch (err) {
      setError(extractApiError(err, "Lỗi khi lưu danh mục"));
    }
  }

  function handleEdit(cat) {
    setEditingId(cat.id);
    setName(cat.name || "");
    setDescription(cat.description || "");
    setActive(Boolean(cat.active));
    setError("");
    setSuccess("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa danh mục này?")) return;
    setError("");
    setSuccess("");
    try {
      await categoryService.remove(id);
      setSuccess("Đã xóa danh mục!");
      loadCategories();
    } catch (err) {
      setError(extractApiError(err, "Không thể xóa danh mục"));
    }
  }

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", marginBottom: 16 }}>Quản lý danh mục món</h1>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>
          {editingId ? `Cập nhật danh mục #${editingId}` : "Thêm danh mục mới"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label>Tên danh mục *</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Cà phê" />
            </div>
            <div className="form-group">
              <label>Trạng thái</label>
              <select className="input" value={String(active)} onChange={(e) => setActive(e.target.value === "true")}>
                <option value="true">Đang hoạt động</option>
                <option value="false">Tạm ẩn</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Mô tả</label>
            <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Mô tả ngắn về danh mục" />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">{editingId ? "Lưu cập nhật" : "Thêm danh mục"}</button>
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
              <th>Tên danh mục</th>
              <th>Mô tả</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>#{cat.id}</td>
                <td><strong>{cat.name}</strong></td>
                <td>{cat.description}</td>
                <td>
                  <span className={`badge ${cat.active ? "badge-success" : "badge-neutral"}`}>
                    {cat.active ? "Hoạt động" : "Tạm ẩn"}
                  </span>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(cat)}>Sửa</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
