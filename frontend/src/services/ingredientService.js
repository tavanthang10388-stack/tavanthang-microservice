import { inventoryApi } from "./api";

export const ingredientService = {
  getAll: async () => {
    const response = await inventoryApi.get("/ingredients");
    return response.data;
  },
  getTransactions: async () => {
    const response = await inventoryApi.get("/ingredients/transactions");
    return response.data;
  },
  create: async (data) => {
    const response = await inventoryApi.post("/ingredients", data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await inventoryApi.put(`/ingredients/${id}`, data);
    return response.data;
  },
  remove: async (id) => {
    await inventoryApi.delete(`/ingredients/${id}`);
  }
};
