import api from "../api/axios";

// ================= DASHBOARD =================

export const getDashboardReport = async () => {
  const response = await api.get("/reports/dashboard");
  return response.data;
};

// ================= TASK STATUS =================

export const getTaskStatusReport = async () => {
  const response = await api.get("/reports/task-status");
  return response.data;
};

// ================= PROJECT PROGRESS =================

export const getProjectProgressReport = async () => {
  const response = await api.get(
    "/reports/project-progress"
  );
  return response.data;
};

// ================= RECENT TASKS =================

export const getRecentTasksReport = async () => {
  const response = await api.get(
    "/reports/recent-tasks"
  );
  return response.data;
};