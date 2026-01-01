// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from "react";
import { getProfile, loginUser, registerUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
    setLoading(false);
  }, []);

  // 🔐 Login user (IMPORTANT FIX)
  const login = async (email, password) => {
    const userData = await loginUser(email, password);  // FIXED HERE ✔
    localStorage.setItem("token", userData.token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  // 🧾 Register user function
  const register = async (name, email, password) => {
    return await registerUser(name, email, password);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  const refreshProfile = async () => {
    try {
      const profile = await getProfile();
      setUser(profile);
    } catch (err) {
      console.error("Failed to refresh profile:", err);
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      register,
      refreshProfile,
      loading,
      isAuthenticated: !!user
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
