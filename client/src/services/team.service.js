import api from "../api/axios";

// ================= GET MEMBERS =================

export const getMembers = async (workspaceId) => {
  const response = await api.get(
    `/team/workspace/${workspaceId}`
  );

  return response.data;
};

// ================= INVITE MEMBER =================

export const inviteMember = async (data) => {
  const response = await api.post(
    "/team/invite",
    data
  );

  return response.data;
};

// ================= UPDATE ROLE =================

export const updateRole = async (
  memberId,
  role
) => {
  const response = await api.patch(
    `/team/${memberId}/role`,
    { role }
  );

  return response.data;
};

// ================= REMOVE MEMBER =================

export const removeMember = async (
  memberId
) => {
  const response = await api.delete(
    `/team/${memberId}`
  );

  return response.data;
};