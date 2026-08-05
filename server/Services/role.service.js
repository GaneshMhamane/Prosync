const Role = require("../models/Role");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");

// ================= CREATE ROLE =================

const createRoleService = async (data, userId) => {
  const {
    name,
    description,
    permissions,
    workspace,
    organization,
  } = data;

  const existing = await Role.findOne({
    name: name.trim(),
    workspace: workspace || null,
    organization: organization || null,
    isArchived: false,
  });

  if (existing) {
    throw new ApiError(400, "Role already exists");
  }

  const role = await Role.create({
    name,
    description,
    permissions,
    workspace,
    organization,
    createdBy: userId,
  });

  return Role.findById(role._id)
    .populate("createdBy", "firstName lastName email")
    .populate("workspace", "name")
    .populate("organization", "name");
};

// ================= GET ROLES =================

const getRolesService = async () => {
  return Role.find({
    isArchived: false,
  })
    .populate("createdBy", "firstName lastName")
    .populate("workspace", "name")
    .populate("organization", "name")
    .sort({ createdAt: -1 });
};

// ================= GET ROLE =================

const getRoleByIdService = async (roleId) => {
  const role = await Role.findById(roleId)
    .populate("createdBy", "firstName lastName email")
    .populate("workspace", "name")
    .populate("organization", "name");

  if (!role || role.isArchived) {
    throw new ApiError(404, "Role not found");
  }

  return role;
};

// ================= UPDATE ROLE =================

const updateRoleService = async (roleId, data) => {
  const role = await Role.findById(roleId);

  if (!role || role.isArchived) {
    throw new ApiError(404, "Role not found");
  }

  Object.assign(role, data);

  await role.save();

  return role;
};

// ================= DELETE ROLE =================

const deleteRoleService = async (roleId) => {
  const role = await Role.findById(roleId);

  if (!role || role.isArchived) {
    throw new ApiError(404, "Role not found");
  }

  if (role.isSystemRole) {
    throw new ApiError(
      400,
      "System roles cannot be deleted"
    );
  }

  role.isArchived = true;

  await role.save();

  return {
    message: "Role archived successfully",
  };
};

// ================= ASSIGN ROLE =================

const assignRoleService = async (
  userId,
  roleId
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const role = await Role.findById(roleId);

  if (!role || role.isArchived) {
    throw new ApiError(404, "Role not found");
  }

  user.roles = user.roles || [];

  const alreadyAssigned = user.roles.some(
    (id) => id.toString() === roleId.toString()
  );

  if (alreadyAssigned) {
    throw new ApiError(
      400,
      "Role already assigned"
    );
  }

  user.roles.push(roleId);

  await user.save();

  return User.findById(user._id)
    .populate("roles")
    .select("-password");
};

// ================= REMOVE ROLE =================

const removeRoleService = async (
  userId,
  roleId
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.roles = (user.roles || []).filter(
    (id) => id.toString() !== roleId.toString()
  );

  await user.save();

  return User.findById(user._id)
    .populate("roles")
    .select("-password");
};

// ================= USER PERMISSIONS =================

const getUserPermissionsService = async (
  userId
) => {
  const user = await User.findById(userId)
    .populate("roles");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const permissions = new Set();

  (user.roles || []).forEach((role) => {
    (role.permissions || []).forEach((permission) => {
      permissions.add(permission);
    });
  });

  return Array.from(permissions);
};

module.exports = {
  createRoleService,
  getRolesService,
  getRoleByIdService,
  updateRoleService,
  deleteRoleService,
  assignRoleService,
  removeRoleService,
  getUserPermissionsService,
};