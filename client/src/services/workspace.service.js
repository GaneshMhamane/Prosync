import api from "../api/axios";

// ==========================
// Create Workspace
// ==========================
export const createWorkspace = async (workspaceData) => {
  const response = await api.post("/workspaces", workspaceData);
  return response.data;
};

// ==========================
// Get My Workspaces
// ==========================
export const getMyWorkspaces = async () => {
  const response = await api.get("/workspaces");
  return response.data;
};

// ==========================
// Get Workspace By ID
// ==========================
export const getWorkspaceById = async (id) => {
  const response = await api.get(`/workspaces/${id}`);
  return response.data;
};

// ==========================
// Update Workspace
// ==========================
export const updateWorkspace = async (id, workspaceData) => {
  const response = await api.put(`/workspaces/${id}`, workspaceData);
  return response.data;
};

// ==========================
// Archive Workspace
// ==========================
export const deleteWorkspace = async (id) => {
  const response = await api.delete(`/workspaces/${id}`);
  return response.data;
};

// ==========================
// Members
// ==========================
export const getWorkspaceMembers = async (workspaceId) => {
  const response = await api.get(`/workspaces/${workspaceId}/members`);
  return response.data;
};

export const addWorkspaceMember = async (workspaceId, memberData) => {
  const response = await api.post(
    `/workspaces/${workspaceId}/members`,
    memberData
  );
  return response.data;
};

export const updateWorkspaceMemberRole = async (
  workspaceId,
  memberId,
  role
) => {
  const response = await api.put(
    `/workspaces/${workspaceId}/members/${memberId}`,
    { role }
  );
  return response.data;
};

export const removeWorkspaceMember = async (
  workspaceId,
  memberId
) => {
  const response = await api.delete(
    `/workspaces/${workspaceId}/members/${memberId}`
  );
  return response.data;
};

// ==========================
// Transfer Ownership
// ==========================
export const transferWorkspaceOwnership = async (
  workspaceId,
  newOwnerId
) => {
  const response = await api.patch(
    `/workspaces/${workspaceId}/transfer-owner`,
    { newOwnerId }
  );

  return response.data;
};