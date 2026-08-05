import api from "../api/axios";

// ===============================
// CREATE PROJECT
// ===============================
export const createProject = async (projectData) => {
  const response = await api.post("/projects", projectData);
  return response.data;
};

// ===============================
// GET MY PROJECTS
// ===============================
export const getMyProjects = async () => {
  const response = await api.get("/projects");
  return response.data;
};

// ===============================
// GET PROJECT BY ID
// ===============================
export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

// ===============================
// UPDATE PROJECT
// ===============================
export const updateProject = async (id, projectData) => {
  const response = await api.put(`/projects/${id}`, projectData);
  return response.data;
};

// ===============================
// ARCHIVE PROJECT
// ===============================
export const archiveProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};