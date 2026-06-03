import { create } from "zustand";

interface NotificationState {
    message: string;
    type: "success" | "error" | "info";
    visible: boolean;

    showNotification: (
        message: string,
        type: "success" | "error" | "info"
    ) => void;

    hideNotification: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
    message: "",
    type: "info",
    visible: false,

    showNotification: (message, type) =>
        set({
            message,
            type,
            visible: true,
        }),

    hideNotification: () =>
        set({
            visible: false,
        }),
}));