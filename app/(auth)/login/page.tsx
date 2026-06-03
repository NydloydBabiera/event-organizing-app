"use client";

import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useLoadingStore } from "@/lib/stores/useLoadingStore";
import { useNotificationStore } from "@/lib/stores/useNotificationStore";
import { login, registerUser } from "@/services/auth.service";
import Button from "@/ui/Button";
import Form, { FormField } from "@/ui/Form";
import InputField from "@/ui/InputFields";
import Modal from "@/ui/Modal";
import { useRouter } from "next/navigation";
import { useState } from "react";

const fields: FormField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "Enter your name",
  },
  {
    name: "email",
    label: "Email",
    type: "text",
    placeholder: "Enter your email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isOpenModal, setIsOpenModal] = useState(false);
  const router = useRouter();
  const setUser = useAuthStore.getState().setUser;
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { startLoading, stopLoading } = useLoadingStore();
  const showNotification = useNotificationStore(
    (state) => state.showNotification,
  );

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitEvent = async () => {
    startLoading("Creating user...");
    try {
      setLoading(true);
      const data = await registerUser(values);
      showNotification(data.message, "success");
    } catch (error: any) {
      console.error("Error adding guest:", error);
      showNotification(error.response?.data?.message || "Failed to register user", "error");
    } finally {
      setLoading(false);
      stopLoading();
      
    }
  };

  const handleLogin = async () => {
    startLoading("Logging in...");
    try {
      setLoading(true);
      setError("");

      const data = await login({ email, password });

      console.log("Login successful:", data);

      if (data.token) {
        document.cookie = `token=${data.token}; path=/; max-age=86400; SameSite=Lax`;

        setUser({ id: data.id, name: data.name, email: data.email });
        
      showNotification("Logged in successfully", "success");
        router.push("/home");
      } else {
        setError("No token received");
        console.error("No token received");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
      console.log("error");
      showNotification("Failed to create event", "error");
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  const createAccountDetailsSection = (
    <div>
      <div className="max-w-md mx-auto">
        <Form
          fields={fields}
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmitEvent}
          submitText="Login"
          footer={
            <Button className="btn-primary w-full" disabled={loading}>
              Register
            </Button>
          }
        />
      </div>
    </div>
  );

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
            <Button
              className="btn-primary w-full"
              onClick={() => setIsOpenModal(true)}
              disabled={loading}
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title="Create your account"
      >
        {createAccountDetailsSection}
      </Modal>
    </div>
  );
}
