import api from "./api";

export const fetchProducts = async ({
  page = 1,
  search = "",
  limit,
} = {}) => {
  const params = {};
  if (page) params.page = page;
  if (search) params.search = search;
  if (limit) params.limit = limit;
  const { data } = await api.get("/products", { params });
  return data;
};

export const fetchUsers = async ({ page = 1, search = "", limit } = {}) => {
  const params = { page, search, limit };
  const { data } = await api.get("/admin/users", { params });
  return data;
};

export const fetchSellers = async ({ page = 1, search = "", limit } = {}) => {
  const params = { page, search, limit };
  const { data } = await api.get("/admin/sellers", { params });
  return data;
};
export const verifySeller = async (id, verified = true) => {
  const { data } = await api.put(`/admin/sellers/${id}/verify`, { verified });
  return data;
};

export const fetchAdminOrders = async ({ page = 1, limit } = {}) => {
  const params = { page, limit };
  const { data } = await api.get("/admin/orders", { params });
  return data;
};

export const updateOrderStatus = async (id, orderStatus) => {
  const { data } = await api.put(`/admin/orders/${id}/status`, { orderStatus });
  return data;
};

export const markOrderPaid = async (id) => {
  const { data } = await api.put(`/admin/orders/${id}/mark-paid`);
  return data;
};

export const deleteOrder = async (id) => {
  const { data } = await api.delete(`/admin/orders/${id}`);
  return data;
};

export const fetchSalesReport = async () => {
  const { data } = await api.get("/admin/reports/sales");
  return data;
};

export const fetchAdminDashboard = async () => {
  const { data } = await api.get("/admin/dashboard");
  return data;
};

// Offers (Admin)
export const getOffers = async (params = {}) => {
  const { data } = await api.get("/admin/offers", { params });
  return data;
};

export const createOffer = async (payload) => {
  // payload can be FormData or plain object
  const headers = payload instanceof FormData ? { "Content-Type": "multipart/form-data" } : {};
  const { data } = await api.post("/admin/offers", payload, { headers });
  return data;
};

export const updateOffer = async (id, payload) => {
  const headers = payload instanceof FormData ? { "Content-Type": "multipart/form-data" } : {};
  const { data } = await api.put(`/admin/offers/${id}`, payload, { headers });
  return data;
};

export const deleteOffer = async (id) => {
  const { data } = await api.delete(`/admin/offers/${id}`);
  return data;
};

export const toggleOffer = async (id) => {
  const { data } = await api.put(`/admin/offers/${id}/toggle`);
  return data;
};
