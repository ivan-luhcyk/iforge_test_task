"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setToken(null);
    setError(null);

    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000";
      const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data?.token ?? null);
      } else {
        let message = "Login failed.";
        try {
          const data = await response.json();
          if (data?.message) {
            message = data.message;
          } else if (response.status === 401) {
            message = "Invalid credentials.";
          }
        } catch {
          if (response.status === 401) {
            message = "Invalid credentials.";
          }
        }
        setError(message);
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  let statusText: string | null = null;
  if (loading) {
    statusText = "Loading…";
  } else if (token) {
    statusText = `Success! Token: ${token}`;
  } else if (error) {
    statusText = `Error: ${error}`;
  }

  return (
    <main
      style={{
        maxWidth: 360,
        margin: "40px auto",
        padding: 24,
        border: "1px solid #ddd",
        borderRadius: 8,
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}
    >
      <h2 style={{ margin: 0 }}>Login</h2>

      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        Username
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="admin"
          style={{ padding: 8 }}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password"
          style={{ padding: 8 }}
        />
      </label>

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{ padding: 10, cursor: loading ? "not-allowed" : "pointer" }}
      >
        Login
      </button>

      {statusText && <p style={{ margin: 0 }}>{statusText}</p>}
    </main>
  );
}

