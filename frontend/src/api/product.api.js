import api from "./axios";

export const getAllProducts = (params) =>
  api.get("/products", { params });

export const getMyProducts = () =>
  api.get("/products/my/products");

export const createProduct = (formData) =>
  api.post("/products", formData);

export const updateProduct = (id, data) =>
  api.put(`/products/${id}`, data);

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);



