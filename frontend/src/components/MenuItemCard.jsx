const DEFAULT_MENU_IMAGES = {
  "cà phê sữa đá": "/images/menu/ca-phe-sua-da.jpg",
  "cà phê đen đá": "/images/menu/ca-phe-den-da.jpg",
  "bạc xỉu": "/images/menu/bac-xiu.jpg",
  "trà sữa trân châu đường đen": "/images/menu/tra-sua-tran-chau.jpg",
  "trà sữa ô long nướng": "/images/menu/tra-sua-olong.jpg",
  "trà đào cam sả": "/images/menu/tra-dao-cam-sa.jpg",
  "trà vải hoa hồng": "/images/menu/tra-vai-hoa-hong.jpg",
  "matcha đá xay": "/images/menu/matcha-da-xay.jpg",
  "chocolate đá xay": "/images/menu/chocolate-da-xay.jpg",
  "bánh tiramisu": "/images/menu/banh-tiramisu.jpg"
};

function resolveImage(item) {
  if (item.imageUrl && item.imageUrl.trim() !== "") {
    return item.imageUrl.replace(/\.svg$/i, ".jpg");
  }
  const key = (item.name || "").trim().toLowerCase();
  if (DEFAULT_MENU_IMAGES[key]) {
    return DEFAULT_MENU_IMAGES[key];
  }
  if (key.includes("trà sữa")) return "/images/menu/tra-sua-tran-chau.jpg";
  if (key.includes("trà")) return "/images/menu/tra-dao-cam-sa.jpg";
  if (key.includes("matcha")) return "/images/menu/matcha-da-xay.jpg";
  if (key.includes("chocolate")) return "/images/menu/chocolate-da-xay.jpg";
  if (key.includes("bánh")) return "/images/menu/banh-tiramisu.jpg";
  return "/images/menu/ca-phe-sua-da.jpg";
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
