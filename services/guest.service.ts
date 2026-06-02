import { api } from "@/lib/api/api";


export interface GuestPayload {
  guest_id: number, name: string; type: string;
}

export const getGuestsByEvent = async (eventId: number) => {
  const response = await api.get(`/guests/${eventId}`);
  console.log("🚀 ~ getGuestsByEvent ~ response:", response)
  return response.data;
}

export const addGuestToEvent = async (payload: GuestPayload) => {
  const response = await api.post(`/guests/createGuest`, payload);
  return response.data;
}

export const updateGuest = async (payload: GuestPayload) => {
  const response = await api.put(`/guests/${payload.guest_id}`, payload);
  return response.data
}

export const deleteGuest = async (guest_id: Number) => {
  const response = await api.delete(`/guests/${guest_id}`);
  return response
}