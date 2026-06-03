"use client";

import { useNotificationStore } from "@/lib/stores/useNotificationStore";
import { useEffect } from "react";

export default function Notification() {
  const {
    message,
    type,
    visible,
    hideNotification,
  } = useNotificationStore();

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        hideNotification();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, hideNotification]);

  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <div
        className={`rounded-lg px-4 py-3 shadow-lg text-white
          ${
            type === "success"
              ? "bg-green-500"
              : type === "error"
              ? "bg-red-500"
              : "bg-blue-500"
          }
        `}
      >
        {message}
      </div>
    </div>
  );
}