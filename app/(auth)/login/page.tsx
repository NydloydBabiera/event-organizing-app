"use client";

import { useAuthStore } from "@/lib/stores/useAuthStore";
import { login } from "@/services/auth.service";
import Button from "@/ui/Button";
import InputField from "@/ui/InputFields";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const setUser = useAuthStore.getState().setUser;

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await login({ email, password });

      console.log("Login successful:", data);

      if (data.token) {
        document.cookie = `token=${data.token}; path=/; max-age=86400; SameSite=Lax`;

        setUser({ name: data.name, email: data.email });
        router.push("/home");
      } else {
        setError("No token received");
        console.error("No token received");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="login-left">
        <h1 className="login-title">Need Events?</h1>
        <p className="login-subtitle">An event management application</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-card">
          <h2 className="login-heading">Plan your events with us!</h2>

          <div className="login-form">
            <InputField
              type="email"
              placeholder="Enter your email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              type="password"
              placeholder="Enter your password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              className="btn-primary w-full"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
