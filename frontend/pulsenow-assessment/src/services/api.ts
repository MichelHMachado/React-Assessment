// src/services/api.ts
import axios from "axios";

const API_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
});

// ✅ Inject token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Auth
export const loginRequest = (email: string, password: string) =>
  api.post("/auth/login", { email, password });

// ✅ Products
export const getProductsRequest = (page = 1, limit = 12, filters = {}) =>
  api.get("/products", {
    params: { page, limit, ...filters },
  });

export const getProductRequest = (id: string) => api.get(`/products/${id}`);

export const getCategoriesRequest = () => api.get("/categories");

export const getCartRequest = () => api.get("/cart");

export const addToCartRequest = (productId: string, quantity: number = 1) =>
  api.post("/cart", { productId, quantity });

export const updateCartItemRequest = (productId: string, quantity: number) =>
  api.put(`/cart/${productId}`, { quantity });

export const removeFromCartRequest = (productId: string) =>
  api.delete(`/cart/${productId}`);

export const clearCartRequest = () => api.delete("/cart");

export default api;
