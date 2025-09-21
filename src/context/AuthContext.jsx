import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("auth_user");
    return raw ? JSON.parse(raw) : null;
  });
  useEffect(() => {
    if (user) localStorage.setItem("auth_user", JSON.stringify(user));
    else localStorage.removeItem("auth_user");
  }, [user]);

  const login = async (email, password) => {
    const res = await fetch("http://localhost:3000/users?email=" + encodeURIComponent(email));
    const matches = await res.json();
    if (!Array.isArray(matches) || matches.length === 0) throw new Error("Email is not registered");
    const found = matches[0];
    if (String(found.password) !== String(password)) throw new Error("Incorrect password");
    setUser({ id: found.id, email: found.email, name: found.name || "User" });
    return found;
  };
  const register = async ({ name, email, password }) => {
    const existRes = await fetch("http://localhost:3000/users?email=" + encodeURIComponent(email));
    const exist = await existRes.json();
    if (exist.length > 0) throw new Error("Email already exists");
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) throw new Error("Failed to create account");
    const created = await res.json();
    setUser({ id: created.id, email: created.email, name: created.name || "User" });
    return created;
  };
  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  return useContext(AuthContext);
}
