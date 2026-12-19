const DEFAULT_MENU_IMAGES = {
  "cà phê sữa đá": "/images/menu/ca-phe-sua-da.svg",
  "cà phê đen đá": "/images/menu/ca-phe-den-da.svg",
  "bạc xỉu": "/images/menu/bac-xiu.svg",
  "trà sữa trân châu đường đen": "/images/menu/tra-sua-tran-chau.svg",
  "trà sữa ô long nướng": "/images/menu/tra-sua-olong.svg",
  "trà đào cam sả": "/images/menu/tra-dao-cam-sa.svg",
  "trà vải hoa hồng": "/images/menu/tra-vai-hoa-hong.svg",
  "matcha đá xay": "/images/menu/matcha-da-xay.svg",
  "chocolate đá xay": "/images/menu/chocolate-da-xay.svg",
  "bánh tiramisu": "/images/menu/banh-tiramisu.svg"
};

function resolveImage(item) {
  if (item.imageUrl && item.imageUrl.trim() !== "") {
    return item.imageUrl;
  }
  const key = (item.name || "").trim().toLowerCase();
  if (DEFAULT_MENU_IMAGES[key]) {
    return DEFAULT_MENU_IMAGES[key];
  }
  if (key.includes("trà sữa")) return "/images/menu/tra-sua-tran-chau.svg";
  if (key.includes("trà")) return "/images/menu/tra-dao-cam-sa.svg";
  if (key.includes("matcha")) return "/images/menu/matcha-da-xay.svg";
  if (key.includes("chocolate")) return "/images/menu/chocolate-da-xay.svg";
  if (key.includes("bánh")) return "/images/menu/banh-tiramisu.svg";
  return "/images/menu/ca-phe-sua-da.svg";
}

export default function MenuItemCard({ item, onAdd }) {
  const formatPrice = (value) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value || 0);

  const imgSrc = resolveImage(item);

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
