import { api } from "@/lib/api/api";

export interface EventPayload {
  event_id: number; name: string; venue: string; dateSchedule: string; user_id: number;
}

export const getEvents = async () => {
  const response = await api.get("/events");
  return response.data;
}

export const createEvent = async (payload: EventPayload) => {
  const response = await api.post("/events/createEvent", payload);
  return response.data;
}

export const updateEvent = async (payload: EventPayload) => {
  const response = await api.put(`/events/${payload.event_id}`, payload);
  return response.data;
}

export const deleteEvent = async (eventId: Number) => {
  const response = await api.delete(`/events/${eventId}`);
  return response.data;
}

export const getEventsByUser =async (userId: Number) => {
  console.log("🚀 ~ getEventsByUser ~ userId:", userId)
  const response = await api.get(`/events/${userId}`);
  return response.data;
}