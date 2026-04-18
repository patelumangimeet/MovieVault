import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const login = async (username, password) => {
    if (!username || !password) {
      throw new Error("Username and password are required");
    }
    const res = await api.post("/auth/login", { username, password });
    const jwt = res.data.token;
    localStorage.setItem("token", jwt);
    setToken(jwt);
  };

  const register = async (username, password) => {
    if (!username || !password) {
      throw new Error("Username and password are required");
    }
    await api.post("/auth/register", { username, password });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const value = useMemo(
    () => ({ token, isAuthenticated: Boolean(token), login, register, logout }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
