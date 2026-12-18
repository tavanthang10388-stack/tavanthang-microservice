// Mock Authentication tập trung phục vụ phát triển & kiểm thử nghiệp vụ (Lab 05)
export const MOCK_USERS = {
  admin: {
    id: 1,
    username: "admin",
    fullName: "Tạ Văn Thắng (Quản trị viên)",
    role: "Admin"
  },
  staff: {
    id: 2,
    username: "barista01",
    fullName: "Nhân viên Thu ngân / Pha chế",
    role: "Staff"
  },
  customer: {
    id: 3,
    username: "khachhang",
    fullName: "Khách hàng tại quán",
    role: "Customer"
  }
};

const STORAGE_KEY = "cafe_mock_role";

export const getCurrentUser = () => {
  const savedRole = localStorage.getItem(STORAGE_KEY) || "admin";
  return MOCK_USERS[savedRole] || MOCK_USERS.admin;
};

export const switchMockUser = (roleKey) => {
  if (MOCK_USERS[roleKey]) {
    localStorage.setItem(STORAGE_KEY, roleKey);
  }
  return getCurrentUser();
};
