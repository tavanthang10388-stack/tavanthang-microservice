export const TABLE_STATUS_LABEL = {
  AVAILABLE: "Trống",
  OCCUPIED: "Đang phục vụ",
  RESERVED: "Đã đặt trước"
};

export const ORDER_STATUS_LABEL = {
  PENDING: "Chờ xác nhận",
  PROCESSING: "Đang pha chế",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã hủy"
};

export function getTableStatusLabel(status) {
  return TABLE_STATUS_LABEL[status] || status;
}

export function getOrderStatusLabel(status) {
  return ORDER_STATUS_LABEL[status] || status;
}
