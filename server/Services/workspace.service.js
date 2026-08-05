const Workspace = require("../models/Workspace");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");

// ================= CREATE WORKSPACE =================

const createWorkspaceService = async (workspaceData, userId) => {
  const { name, description, color, icon } = workspaceData;

  if (!name) {
    throw new ApiError(400, "Workspace name is required");
  }

  const workspace = await Workspace.create({
    name,
    description,
    color,
    icon,
    owner: userId,
    members: [
      {
        user: userId,
        role: "Owner",
      },
    ],
  });

  return await Workspace.findById(workspace._id)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");
};

// ================= GET MY WORKSPACES =================

const getMyWorkspacesService = async (userId) => {
  const workspaces = await Workspace.find({
    "members.user": userId,
    isArchived: false,
  })
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");

  return workspaces;
};

// ================= GET WORKSPACE BY ID =================

const getWorkspaceByIdService = async (workspaceId, userId) => {
  const workspace = await Workspace.findById(workspaceId)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(404, "Workspace not found");
  }

  const isMember = workspace.members.some(
    (member) => member.user._id.toString() === userId.toString()
  );

  if (!isMember) {
    throw new ApiError(403, "Access denied");
  }

  return workspace;
};

// ================= UPDATE WORKSPACE =================

const updateWorkspaceService = async (
  workspaceId,
  userId,
  workspaceData
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const member = workspace.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!member) {
    throw new ApiError(403, "Access denied");
  }

  if (!["Owner", "Admin"].includes(member.role)) {
    throw new ApiError(
      403,
      "Only Owner or Admin can update workspace"
    );
  }

  const { name, description, color, icon } = workspaceData;

  if (name !== undefined) workspace.name = name;
  if (description !== undefined) workspace.description = description;
  if (color !== undefined) workspace.color = color;
  if (icon !== undefined) workspace.icon = icon;

  await workspace.save();

  return await Workspace.findById(workspace._id)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");
};

// ================= DELETE (ARCHIVE) WORKSPACE =================

const deleteWorkspaceService = async (workspaceId, userId) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace already archived");
  }

  const member = workspace.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!member) {
    throw new ApiError(403, "Access denied");
  }

  if (!["Owner", "Admin"].includes(member.role)) {
    throw new ApiError(
      403,
      "Only Owner or Admin can archive workspace"
    );
  }

  workspace.isArchived = true;

  await workspace.save();

  return workspace;
};
// ================= ADD MEMBER =================

const addMemberService = async (
  workspaceId,
  userId,
  memberData
) => {
  const { email, role } = memberData;

  if (!email) {
    throw new ApiError(400, "Member email is required");
  }

  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const currentMember = workspace.members.find(
    (member) => member.user.toString() === userId.toString()
  );

  if (!currentMember) {
    throw new ApiError(403, "Access denied");
  }

  if (!["Owner", "Admin"].includes(currentMember.role)) {
    throw new ApiError(
      403,
      "Only Owner or Admin can add members"
    );
  }

  const user = await User.findOne({
    email: email.toLowerCase(),
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const alreadyMember = workspace.members.some(
    (member) => member.user.toString() === user._id.toString()
  );

  if (alreadyMember) {
    throw new ApiError(
      400,
      "User is already a workspace member"
    );
  }

  workspace.members.push({
    user: user._id,
    role: role || "Member",
  });

  await workspace.save();

  return await Workspace.findById(workspace._id)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");
};

// ================= GET WORKSPACE MEMBERS =================

const getWorkspaceMembersService = async (
  workspaceId,
  userId
) => {
  const workspace = await Workspace.findById(workspaceId)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email avatar");

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const isMember = workspace.members.some(
    (member) => member.user._id.toString() === userId.toString()
  );

  if (!isMember) {
    throw new ApiError(403, "Access denied");
  }

  return workspace.members;
};

// ================= UPDATE MEMBER ROLE =================

const updateMemberRoleService = async (
  workspaceId,
  memberId,
  userId,
  role
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const currentMember = workspace.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!currentMember) {
    throw new ApiError(403, "Access denied");
  }

  if (!["Owner", "Admin"].includes(currentMember.role)) {
    throw new ApiError(
      403,
      "Only Owner or Admin can update member roles"
    );
  }

  const member = workspace.members.find(
    (m) => m.user.toString() === memberId
  );

  if (!member) {
    throw new ApiError(404, "Member not found");
  }

  if (member.role === "Owner") {
    throw new ApiError(
      400,
      "Owner role cannot be changed"
    );
  }

  member.role = role;

  await workspace.save();

  return await Workspace.findById(workspace._id)
    .populate("owner", "firstName lastName email")
    .populate("members.user", "firstName lastName email");
};

// ================= REMOVE MEMBER =================

const removeMemberService = async (
  workspaceId,
  memberId,
  userId
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (workspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const currentMember = workspace.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!currentMember) {
    throw new ApiError(403, "Access denied");
  }

  if (!["Owner", "Admin"].includes(currentMember.role)) {
    throw new ApiError(
      403,
      "Only Owner or Admin can remove members"
    );
  }

  const member = workspace.members.find(
    (m) => m.user.toString() === memberId
  );

  if (!member) {
    throw new ApiError(404, "Member not found");
  }

  if (member.role === "Owner") {
    throw new ApiError(
      400,
      "Owner cannot be removed"
    );
  }

  workspace.members = workspace.members.filter(
    (member) => member.user.toString() !== memberId
  );

  await workspace.save();

  return {
    message: "Member removed successfully",
  };
};
const transferOwnershipService = async (workspaceId, newOwnerId) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new Error("Workspace not found");
  }

  workspace.members.forEach((member) => {
    if (member.role === "Owner") {
      member.role = "Admin";
    }

    if (member.user.toString() === newOwnerId) {
      member.role = "Owner";
    }
  });

  await workspace.save();

  return workspace;
};
module.exports = {
  createWorkspaceService,
  getMyWorkspacesService,
  getWorkspaceByIdService,
  updateWorkspaceService,
  deleteWorkspaceService,
  addMemberService,
  getWorkspaceMembersService,
  updateMemberRoleService,
  removeMemberService,
  transferOwnershipService,
};