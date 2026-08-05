const {
  createRoleService,
  getRolesService,
  getRoleByIdService,
  updateRoleService,
  deleteRoleService,
  assignRoleService,
  removeRoleService,
  getUserPermissionsService,
} = require("../services/role.service");

// ================= CREATE ROLE =================

const createRole = async (req, res, next) => {
  try {
    const role = await createRoleService(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Role created successfully",
      role,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ALL ROLES =================

const getRoles = async (req, res, next) => {
  try {
    const roles = await getRolesService();

    res.status(200).json({
      success: true,
      count: roles.length,
      roles,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ROLE =================

const getRoleById = async (req, res, next) => {
  try {
    const role = await getRoleByIdService(
      req.params.roleId
    );

    res.status(200).json({
      success: true,
      role,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE ROLE =================

const updateRole = async (req, res, next) => {
  try {
    const role = await updateRoleService(
      req.params.roleId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Role updated successfully",
      role,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE ROLE =================

const deleteRole = async (req, res, next) => {
  try {
    const result = await deleteRoleService(
      req.params.roleId
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ASSIGN ROLE =================

const assignRole = async (req, res, next) => {
  try {
    const { userId, roleId } = req.body;

    const user = await assignRoleService(
      userId,
      roleId
    );

    res.status(200).json({
      success: true,
      message: "Role assigned successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= REMOVE ROLE =================

const removeRole = async (req, res, next) => {
  try {
    const { userId, roleId } = req.body;

    const user = await removeRoleService(
      userId,
      roleId
    );

    res.status(200).json({
      success: true,
      message: "Role removed successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET MY PERMISSIONS =================

const getMyPermissions = async (
  req,
  res,
  next
) => {
  try {
    const permissions =
      await getUserPermissionsService(
        req.user._id
      );

    res.status(200).json({
      success: true,
      count: permissions.length,
      permissions,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
  assignRole,
  removeRole,
  getMyPermissions,
};