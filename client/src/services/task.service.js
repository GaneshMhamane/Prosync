import api from "../api/axios";

// ===============================
// CREATE TASK
// ===============================
export const createTask = async (taskData) => {
  const response = await api.post("/tasks", taskData);
  return response.data;
};

// ===============================
// GET MY TASKS
// ===============================
export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};

// ===============================
// GET TASK BY ID
// ===============================
export const getTaskById = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

// ===============================
// UPDATE TASK
// ===============================
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);
  return response.data;
};

// ===============================
// ARCHIVE TASK
// ===============================
export const archiveTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};