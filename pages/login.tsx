import { useState } from "react";
import { api } from "../lib/api";   // 👈 import something = makes it a module

export default function Login() {   // 👈 default export = required for Next.js pages
  const [userId, setUserId] = useState("");
  const [token, setToken] = useState("");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.post("/auth/login", { userId });
    localStorage.setItem("token", res.data.access_token);
    setToken(res.data.access_token);
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h1>🔐 Login</h1>
      <form onSubmit={login}>
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      {token && <p>✅ Logged in with token</p>}
    </div>
  );
}
