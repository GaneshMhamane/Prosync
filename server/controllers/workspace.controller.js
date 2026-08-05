const {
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
} = require("../services/workspace.service");

// ================= CREATE WORKSPACE =================

const createWorkspace = async (req, res, next) => {
  try {
    const workspace = await createWorkspaceService(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Workspace created successfully",
      workspace,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET MY WORKSPACES =================

const getMyWorkspaces = async (req, res, next) => {
  try {
    const workspaces = await getMyWorkspacesService(req.user._id);

    res.status(200).json({
      success: true,
      count: workspaces.length,
      workspaces,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WORKSPACE BY ID =================

const getWorkspaceById = async (req, res, next) => {
  try {
    const workspace = await getWorkspaceByIdService(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      workspace,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE WORKSPACE =================

const updateWorkspace = async (req, res, next) => {
  try {
    const workspace = await updateWorkspaceService(
      req.params.id,
      req.user._id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Workspace updated successfully",
      workspace,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE (ARCHIVE) WORKSPACE =================

const deleteWorkspace = async (req, res, next) => {
  try {
    await deleteWorkspaceService(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Workspace archived successfully",
    });
  } catch (error) {
    next(error);
  }
};
// ================= ADD MEMBER =================

const addMember = async (req, res, next) => {
  try {
    const workspace = await addMemberService(
      req.params.workspaceId,
      req.user._id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Member added successfully",
      workspace,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET WORKSPACE MEMBERS =================

const getWorkspaceMembers = async (req, res, next) => {
  try {
    const members = await getWorkspaceMembersService(
      req.params.workspaceId,
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE MEMBER ROLE =================

const updateMemberRole = async (req, res, next) => {
  try {
    const workspace = await updateMemberRoleService(
      req.params.workspaceId,
      req.params.memberId,
      req.user._id,
      req.body.role
    );

    res.status(200).json({
      success: true,
      message: "Member role updated successfully",
      workspace,
    });
  } catch (error) {
    next(error);
  }
};

// ================= REMOVE MEMBER =================

const removeMember = async (req, res, next) => {
  try {
    const result = await removeMemberService(
      req.params.workspaceId,
      req.params.memberId,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};
const transferOwnership = async (req, res, next) => {
  try {
    const workspace = await transferOwnershipService(
      req.params.workspaceId,
      req.body.newOwnerId
    );

    res.status(200).json({
      success: true,
      message: "Workspace ownership transferred successfully",
      workspace,
    });
  } catch (err) {
    next(err);
  }
};
module.exports = {
  createWorkspace,
  getMyWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
  addMember,
  getWorkspaceMembers,
  updateMemberRole,
  removeMember,
  transferOwnership,
};