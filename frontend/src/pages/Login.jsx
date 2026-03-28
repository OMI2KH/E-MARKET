import React, { useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import Button from "../components/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/users/login", { email, password });
      localStorage.setItem("token", res.data.token);
      alert("✅ Login successful!");
      window.location.href = "/profile";
    } catch (err) {
      alert("❌ Login failed");
    }
  };

  return (
    <Layout>
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <input
        type="email"
        placeholder="Email"
        className="border p-2 mb-2 w-full rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 mb-4 w-full rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button onClick={login}>Login</Button>
    </Layout>
  );
}
