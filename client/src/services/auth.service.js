import api from "../api/axios";

// Register User
export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

// Login User
export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

// Get Logged In User
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Update Profile
export const updateProfile = async (data) => {
  const response = await api.put("/auth/profile", data);
  return response.data;
};

// Change Password
export const changePassword = async (data) => {
  const response = await api.put("/auth/change-password", data);
  return response.data;
};