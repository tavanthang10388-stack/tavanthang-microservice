import { resolveMenuImage } from "../utils/menuImage";

export default function MenuItemCard({ item, onAdd }) {
  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  const imgSrc = resolveMenuImage(item);

  return (
    <div className="menu-card">
      <div>
        <div className="menu-card-thumb">
          <img src={imgSrc} alt={item.name} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginTop: 10, gap: 8 }}>
          <h3 style={{ fontSize: "1.02rem" }}>{item.name}</h3>
          <span className={`badge ${item.isAvailable ? "badge-success" : "badge-danger"}`}>
            {item.isAvailable ? "Còn món" : "Hết món"}
          </span>
        </div>
        {item.categoryName && (
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 2 }}>
            {item.categoryName}
          </div>
        )}
        {item.description && (
          <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: 6 }}>
            {item.description}
          </p>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
        <span className="price">{formatPrice(item.price)}</span>
        <button
          className="btn btn-primary btn-sm"
          disabled={!item.isAvailable}
          onClick={() => onAdd(item)}
        >
          + Thêm món
        </button>
      </div>
    </div>
  );
}
