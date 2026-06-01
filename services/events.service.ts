import { api } from "@/lib/api/api";

export const getEvents = async () => {
  const response = await api.get("/events");
  return response.data;
}