import { api } from "@/lib/api/api"

export interface TaskPayload {
    task_id: number, name: string, description: string, event_id: number
}

export const addTask = async (payload: TaskPayload) => {
    const response = await api.post("/tasks/createTask", payload);
    return response.data;
}

export const getTaskByEvent = async (event_id: number) => {
    const response = await api.get(`/tasks/${event_id}`);
    return response.data;
}

export const updateTaskStatus = async (task_id: number, status: boolean) => {
    const response = await api.put(`/tasks/updateStatus/${task_id}`, { status })
    return response.data;
}

export const updateTask = async (payload: TaskPayload) => {
    const response = await api.put(`/tasks/updateTask/${payload.task_id}`, payload)
    return response.data;
}

export const deleteTask = async (task_id: number) => {
    const response = await api.delete(`/tasks/${task_id}`);
    return response.data
}