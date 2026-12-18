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

export const PAYMENT_METHOD_LABEL = {
  CASH: "Tiền mặt",
  BANK_TRANSFER: "Chuyển khoản QR",
  E_WALLET: "Ví điện tử"
};

export const PAYMENT_STATUS_LABEL = {
  PAID: "Đã thanh toán",
  REFUNDED: "Đã hoàn tiền"
};

export function getTableStatusLabel(status) {
  return TABLE_STATUS_LABEL[status] || status;
}

export function getOrderStatusLabel(status) {
  return ORDER_STATUS_LABEL[status] || status;
}

export function getPaymentMethodLabel(method) {
  return PAYMENT_METHOD_LABEL[method] || method;
}

export function getPaymentStatusLabel(status) {
  return PAYMENT_STATUS_LABEL[status] || status;
}
