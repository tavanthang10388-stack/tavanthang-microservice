export function extractApiError(err, fallback = "Có lỗi xảy ra!") {
  const data = err?.response?.data;
  if (!data) return fallback;
  if (data.errors && typeof data.errors === "object") {
    const details = Object.values(data.errors).join(" | ");
    return `${data.message || "Dữ liệu không hợp lệ"}: ${details}`;
  }
  return data.message || fallback;
}
