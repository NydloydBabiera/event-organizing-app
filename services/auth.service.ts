import { api } from "@/lib/api/api";


interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string,
  email: string,
  password: string,
}

export const login = async (
  payload: LoginPayload
) => {
  const response = await api.post(
    "/users/login",
    payload
  );

  return response.data;
};

export const registerUser = async (payload: RegisterPayload) => {
  const response = await api.post("/users/register",payload);
  return response.data
}