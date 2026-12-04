import React, { createContext, useContext, useState, useCallback } from "react";
import { api, storage } from "@/lib/api";
import type { AuthState, User, RegisterInput } from "@/types";

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => storage.getUser());
  const [token, setToken] = useState<string | null>(() => storage.getToken());
  const isLoading = false;

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    const payload = res.data?.data ?? res.data;
    const { token: newToken, user: newUser } = payload;
    storage.setToken(newToken);
    storage.setUser(newUser);
    setToken(newToken);
    setUser(newUser);
  }, []);

  const register = useCallback(async (data: RegisterInput) => {
    await api.post("/auth/register", data);
  }, []);

  const logout = useCallback(() => {
    api.post("/auth/logout").catch(() => {});
    storage.removeToken();
    storage.removeUser();
    setToken(null);
    setUser(null);
    window.location.href = "/login";
  }, []);

  const refreshUser = useCallback(async () => {
    const res = await api.get("/auth/me");
    const payload = res.data?.data ?? res.data;
    const u = payload?.user ?? payload;
    storage.setUser(u);
    setUser(u);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, isLoading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
