import { orderApi } from "./api";

export const tableService = {
  getAll: async (status) => {
    const response = await orderApi.get("/tables", {
      params: status ? { status } : {}
    });
    return response.data;
  },
  getById: async (id) => {
    const response = await orderApi.get(`/tables/${id}`);
    return response.data;
  },
  create: async (data) => {
    const response = await orderApi.post("/tables", data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await orderApi.put(`/tables/${id}`, data);
    return response.data;
  },
  updateStatus: async (id, status) => {
    const response = await orderApi.patch(`/tables/${id}/status`, { status });
    return response.data;
  },
  remove: async (id) => {
    await orderApi.delete(`/tables/${id}`);
  }
};
