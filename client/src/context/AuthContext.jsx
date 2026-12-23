import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // أول ما يفتح الموقع: اسأل السيرفر "مين مسجل دخول؟"
 useEffect(() => {
  api("/api/auth/me")
    .then((data) => {
      // لو الجواب {user: ...} خذي user، لو لأ خذي الجواب نفسه
      const u = data && "user" in data ? data.user : data;
      setUser(u && u.name ? u : null);
    })
    .catch(() => setUser(null))
    .finally(() => setLoading(false));
}, []);

  const register = async (name, email, password) =>
    setUser(await api("/api/auth/register", { method: "POST", body: { name, email, password } }));

  const login = async (email, password) =>
    setUser(await api("/api/auth/login", { method: "POST", body: { email, password } }));

  const logout = async () => {
    await api("/api/auth/logout", { method: "POST" });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);