import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("productr_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally — clear token and redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("productr_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ── Auth ────────────────────────────────────────────────────────────────
export const sendOtp = (identifier) =>
  api.post("/auth/send-otp", { identifier });

export const verifyOtp = (identifier, otp) =>
  api.post("/auth/verify-otp", { identifier, otp });

export const getMe = () => api.get("/auth/me");

// ── Products ────────────────────────────────────────────────────────────
export const getProducts = (params) => api.get("/products", { params });
export const createProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const togglePublish = (id) => api.patch(`/products/${id}/publish`);

export default api;
