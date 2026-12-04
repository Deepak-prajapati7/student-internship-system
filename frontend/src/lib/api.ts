import axios, { type AxiosInstance } from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:5001/api");

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("internflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("internflow_token");
      localStorage.removeItem("internflow_user");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export const storage = {
  getToken: () => localStorage.getItem("internflow_token"),
  setToken: (token: string) => localStorage.setItem("internflow_token", token),
  removeToken: () => localStorage.removeItem("internflow_token"),
  getUser: () => {
    const raw = localStorage.getItem("internflow_user");
    return raw ? JSON.parse(raw) : null;
  },
  setUser: (user: unknown) => localStorage.setItem("internflow_user", JSON.stringify(user)),
  removeUser: () => localStorage.removeItem("internflow_user"),
};