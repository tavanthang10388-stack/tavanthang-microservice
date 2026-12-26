export const MENU_IMAGE_OPTIONS = [
  { label: "Cà phê sữa đá", value: "/images/menu/ca-phe-sua-da.jpg" },
  { label: "Cà phê đen đá", value: "/images/menu/ca-phe-den-da.jpg" },
  { label: "Bạc xỉu", value: "/images/menu/bac-xiu.jpg" },
  { label: "Trà sữa trân châu đường đen", value: "/images/menu/tra-sua-tran-chau.jpg" },
  { label: "Trà sữa Ô Long nướng", value: "/images/menu/tra-sua-olong.jpg" },
  { label: "Trà đào cam sả", value: "/images/menu/tra-dao-cam-sa.jpg" },
  { label: "Trà vải hoa hồng", value: "/images/menu/tra-vai-hoa-hong.jpg" },
  { label: "Matcha đá xay", value: "/images/menu/matcha-da-xay.jpg" },
  { label: "Chocolate đá xay", value: "/images/menu/chocolate-da-xay.jpg" },
  { label: "Bánh Tiramisu", value: "/images/menu/banh-tiramisu.jpg" }
];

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

export function resolveMenuImage(item) {
  if (item?.imageUrl && item.imageUrl.trim() !== "") {
    return item.imageUrl.replace(/\.svg$/i, ".jpg");
  }
  const key = (item?.name || "").trim().toLowerCase();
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
