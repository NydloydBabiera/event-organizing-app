import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  id: number;
  name: string;
  email: string;
};

type Event = {
  event_id: number;
  name: string;
  venue: string;
  date_schedule: string;
  user_id: number;
}

type AuthStore = {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
};

type EventStore = {
  event: Event | null;
  setEvent: (event: Event) => void;
  clearEvent: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "auth-storage",
    }
  )
);

export const useEventStore = create<EventStore>()(
  persist(
    (set) => ({
      event: null,
      setEvent: (event) => set({ event }),
      clearEvent: () => set({ event: null }),
    }),
    {
      name: "event-storage",
    }
  )
);
