import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { categoryService } from "../../services/categoryService";
import { menuItemService } from "../../services/menuItemService";
import { tableService } from "../../services/tableService";
import { orderService } from "../../services/orderService";
import MenuItemCard from "../../components/MenuItemCard";
import CartPanel from "../../components/CartPanel";

export default function MenuListPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("categoryId") || "");
  const [search, setSearch] = useState("");

  const [cart, setCart] = useState([]);
  const [tableId, setTableId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInitial() {
      try {
        const [cats, tbls] = await Promise.all([
          categoryService.getAll(true),
          tableService.getAll()
        ]);
        setCategories(cats);
        setTables(tbls);
      } catch (err) {
        setError(err.response?.data?.message || "Không thể tải dữ liệu từ Backend (8081 / 8082).");
      }
    }
    loadInitial();
  }, []);

  useEffect(() => {
    async function loadItems() {
      try {
        const params = {};
        if (selectedCategory) params.categoryId = selectedCategory;
        if (search.trim()) params.search = search.trim();
        const items = await menuItemService.getAll(params);
        setMenuItems(items);

        const quickAddId = searchParams.get("add");
        if (quickAddId) {
          const found = items.find((i) => String(i.id) === quickAddId && i.isAvailable);
          if (found) {
            handleAddToCart(found);
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || "Không thể tải danh sách món.");
      }
    }
    loadItems();
  }, [selectedCategory, search]);

  function handleAddToCart(item) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1, note: "" }];
    });
  }

  function handleUpdateQty(id, qty) {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  }

  function handleUpdateNote(id, note) {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, note } : i)));
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  async function handleCreateOrder() {
    setError("");
    if (!tableId) {
      setError("Vui lòng chọn bàn phục vụ trước khi đặt món!");
      return;
    }
    if (cart.length === 0) {
      setError("Vui lòng chọn ít nhất 1 món!");
      return;
    }

    const orderData = {
      tableId: Number(tableId),
      customerName: customerName.trim() || "Khách lẻ",
      note: orderNote.trim(),
      items: cart.map((item) => ({
        menuItemId: item.id,
        quantity: Number(item.quantity),
        note: item.note || ""
      }))
    };

    try {
      setLoading(true);
      const created = await orderService.create(orderData);
      setCart([]);
      setOrderNote("");
      navigate("/order-success", { state: { order: created } });
    } catch (err) {
      const msg = err.response?.data?.message || "Không thể tạo đơn hàng. Vui lòng thử lại!";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: "1.6rem", marginBottom: 6 }}>Thực đơn quán &amp; Đặt món</h1>
        <p style={{ color: "var(--text-muted)" }}>
          Chọn món bên trái, chọn bàn và xác nhận phiếu gọi món bên phải (giao tiếp Order Service → Menu Service).
        </p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="menu-layout">
        <div>
          <div className="filter-bar">
            <button
              className={`chip ${selectedCategory === "" ? "active" : ""}`}
              onClick={() => setSelectedCategory("")}
            >
              Tất cả
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`chip ${String(cat.id) === String(selectedCategory) ? "active" : ""}`}
                onClick={() => setSelectedCategory(String(cat.id))}
              >
                {cat.name}
              </button>
            ))}
            <input
              className="input"
              style={{ maxWidth: 240, marginLeft: "auto" }}
              type="text"
              placeholder="🔍 Tìm tên món..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="grid-3">
            {menuItems.map((item) => (
              <MenuItemCard key={item.id} item={item} onAdd={handleAddToCart} />
            ))}
          </div>

          {menuItems.length === 0 && (
            <div className="card" style={{ textAlign: "center", color: "var(--text-muted)" }}>
              Không tìm thấy món phù hợp.
            </div>
          )}
        </div>

        <CartPanel
          cart={cart}
          tables={tables}
          tableId={tableId}
          setTableId={setTableId}
          customerName={customerName}
          setCustomerName={setCustomerName}
          orderNote={orderNote}
          setOrderNote={setOrderNote}
          onUpdateQty={handleUpdateQty}
          onUpdateNote={handleUpdateNote}
          onRemove={handleRemove}
          onSubmit={handleCreateOrder}
          loading={loading}
        />
      </div>
    </div>
  );
}
