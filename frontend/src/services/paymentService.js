import { paymentApi } from "./api";

export const paymentService = {
  getAll: async (method) => {
    const response = await paymentApi.get("/payments", {
      params: method ? { method } : {}
    });
    return response.data;
  },
  getById: async (id) => {
    const response = await paymentApi.get(`/payments/${id}`);
    return response.data;
  },
  create: async (data) => {
    const response = await paymentApi.post("/payments", data);
    return response.data;
  },
  refund: async (id) => {
    const response = await paymentApi.patch(`/payments/${id}/refund`);
    return response.data;
  }
};
