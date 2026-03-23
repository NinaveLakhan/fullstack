import api from "./api";

export const listCategories = async () => {
  const { data } = await api.get("/admin/categories");
  return data;
};

export const createCategory = async ({ name, parentId, icon }) => {
  const { data } = await api.post("/admin/categories", { name, parentId, icon });
  return data;
};

export const deleteCategory = async (id) => {
  const { data } = await api.delete(`/admin/categories/${id}`);
  return data;
};

export const toggleCategory = async (id) => {
  const { data } = await api.put(`/admin/categories/${id}/toggle`);
  return data;
};

export const seedCategories = async () => {
  const { data } = await api.post("/admin/categories/seed");
  return data;
};
