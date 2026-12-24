import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Tat ca cac Microservice deu di qua API Gateway (Port 8080)
export const menuApi = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

export const orderApi = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

export const inventoryApi = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

export const paymentApi = axios.create({
  baseURL: API_URL,
  timeout: 10000
});
