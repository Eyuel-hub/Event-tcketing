// src/services/authService.js
import axios from "axios";

// ✅ Create axios instance for auth routes
const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
  withCredentials: true, // useful if cookies or sessions are used
});

// ✅ Automatically attach token to all requests (if available)
API.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");
  const token = user ? JSON.parse(user).token : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🧾 Register new user
export const registerUser = async (name, email, password) => {
  const res = await API.post("/register", { name, email, password });
  return res.data; // Expected: { user, token }
};

// 🔐 Login user
export const loginUser = async (email, password) => {
  const res = await API.post("/login", { email, password });
  return res.data;
};


// 👤 Fetch logged-in user profile
export const getProfile = async () => {
  const res = await API.get("/profile");
  return res.data; // Expected: user object
};

export default API;
