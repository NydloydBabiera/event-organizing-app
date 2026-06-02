"use client";
import Button from "@/ui/Button";
import InputField from "@/ui/InputFields";
import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {};
  return (
    <div className="div-panel">
      {/* RIGHT SIDE */}
      <div className="min-h-screen flex flex-col md:flex-row">
        <div className="login-card">
          <h2 className="login-heading">Tell us about yourself</h2>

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
              onClick={handleRegister}
              disabled={loading}
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
