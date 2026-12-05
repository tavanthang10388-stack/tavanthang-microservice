import { menuApi } from "./api";

export const menuItemService = {
  getAll: async (params = {}) => {
    const response = await menuApi.get("/menu-items", { params });
    return response.data;
  },
  getById: async (id) => {
    const response = await menuApi.get(`/menu-items/${id}`);
    return response.data;
  },
  create: async (data) => {
    const response = await menuApi.post("/menu-items", data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await menuApi.put(`/menu-items/${id}`, data);
    return response.data;
  },
  updateAvailability: async (id, isAvailable) => {
    const response = await menuApi.patch(`/menu-items/${id}/availability`, { isAvailable });
    return response.data;
  },
  remove: async (id) => {
    await menuApi.delete(`/menu-items/${id}`);
  }
};
