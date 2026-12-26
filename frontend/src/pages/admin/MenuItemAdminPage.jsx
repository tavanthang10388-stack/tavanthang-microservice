import { useEffect, useState } from "react";
import { categoryService } from "../../services/categoryService";
import { menuItemService } from "../../services/menuItemService";
import { extractApiError } from "../../utils/errorHelper";
import { MENU_IMAGE_OPTIONS, resolveMenuImage } from "../../utils/menuImage";

export default function MenuItemAdminPage() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadData() {
    try {
      const [menuData, catData] = await Promise.all([
        menuItemService.getAll(),
        categoryService.getAll()
      ]);
      setItems(menuData);
      setCategories(catData);
    } catch (err) {
      setError(extractApiError(err, "Không thể tải thực đơn"));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setName("");
    setPrice("");
    setCategoryId("");
    setDescription("");
    setImageUrl("");
    setIsAvailable(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      name,
      price: price === "" ? null : Number(price),
      categoryId: categoryId === "" ? null : Number(categoryId),
      description,
      imageUrl,
      isAvailable
    };

    try {
      if (editingId) {
        await menuItemService.update(editingId, payload);
        setSuccess("Cập nhật món thành công!");
      } else {
        await menuItemService.create(payload);
        setSuccess("Thêm món mới thành công!");
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Lỗi khi lưu món"));
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setName(item.name || "");
    setPrice(item.price ?? "");
    setCategoryId(item.categoryId ?? "");
    setDescription(item.description || "");
    setImageUrl(resolveMenuImage(item));
    setIsAvailable(Boolean(item.isAvailable));
    setError("");
    setSuccess("");
  }

  async function handleToggleAvailability(item) {
    setError("");
    try {
      await menuItemService.updateAvailability(item.id, !item.isAvailable);
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Không thể cập nhật trạng thái món"));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa món này?")) return;
    setError("");
    setSuccess("");
    try {
      await menuItemService.remove(id);
      setSuccess("Đã xóa món!");
      loadData();
    } catch (err) {
      setError(extractApiError(err, "Không thể xóa món"));
    }
  }

  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", marginBottom: 16 }}>Quản lý thực đơn đồ uống</h1>

      {error && <div className="alert-error">{error}</div>}
      {success && <div className="alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: "1.1rem", marginBottom: 12 }}>
          {editingId ? `Cập nhật món #${editingId}` : "Thêm món mới"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid-3">
            <div className="form-group">
              <label>Tên món *</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Trà sữa Ô Long" />
            </div>
            <div className="form-group">
              <label>Giá bán (VNĐ) *</label>
              <input className="input" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="VD: 45000" />
            </div>
            <div className="form-group">
              <label>Danh mục *</label>
              <select className="input" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                <option value="">-- Chọn danh mục --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid-3">
            <div className="form-group">
              <label>Chọn ảnh có sẵn</label>
              <select
                className="input"
                value={MENU_IMAGE_OPTIONS.some((o) => o.value === imageUrl) ? imageUrl : ""}
                onChange={(e) => {
                  if (e.target.value) setImageUrl(e.target.value);
                }}
              >
                <option value="">-- Chọn ảnh từ thư viện --</option>
                {MENU_IMAGE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>URL hình ảnh</label>
              <input className="input" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="/images/menu/... hoặc https://..." />
            </div>
            <div className="form-group">
              <label>Trạng thái phục vụ</label>
              <select className="input" value={String(isAvailable)} onChange={(e) => setIsAvailable(e.target.value === "true")}>
                <option value="true">Còn món</option>
                <option value="false">Hết món</option>
              </select>
            </div>
          </div>
          {imageUrl && (
            <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={imageUrl}
                alt="Xem trước"
                style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 8, border: "1px solid var(--border)" }}
              />
              <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Xem trước hình ảnh món</span>
            </div>
          )}
          <div className="form-group">
            <label>Mô tả món</label>
            <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Mô tả hương vị..." />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">{editingId ? "Lưu cập nhật" : "Thêm món"}</button>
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
              <th>Hình ảnh</th>
              <th>Tên món</th>
              <th>Danh mục</th>
              <th>Giá bán</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>#{item.id}</td>
                <td>
                  <img
                    src={resolveMenuImage(item)}
                    alt={item.name}
                    style={{ width: 56, height: 42, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }}
                  />
                </td>
                <td><strong>{item.name}</strong></td>
                <td>{item.categoryName}</td>
                <td>{formatPrice(item.price)}</td>
                <td>
                  <button
                    className={`badge ${item.isAvailable ? "badge-success" : "badge-danger"}`}
                    style={{ border: "none", cursor: "pointer" }}
                    onClick={() => handleToggleAvailability(item)}
                    title="Nhấn để đổi trạng thái"
                  >
                    {item.isAvailable ? "Còn món" : "Hết món"}
                  </button>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(item)}>Sửa</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
