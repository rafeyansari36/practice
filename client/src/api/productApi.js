import axios from "axios";

// One axios instance = one place to change the URL, headers, or auth token.
// Components never touch HTTP directly.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

// These five mirror the five backend routes exactly.
export const getProducts = () => api.get("/");
export const getProduct = (id) => api.get(`/${id}`);
export const createProduct = (data) => api.post("/", data);
export const updateProduct = (id, data) => api.put(`/${id}`, data);
export const deleteProduct = (id) => api.delete(`/${id}`);
