// src/api/auth.api.js
import api from "./axios";

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const logoutUser = () => {
  localStorage.removeItem("token");
};
