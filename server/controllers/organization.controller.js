const {
  createOrganizationService,
  getMyOrganizationsService,
  getOrganizationByIdService,
  updateOrganizationService,
  deleteOrganizationService,
  addMemberService,
  removeMemberService,
  updateMemberRoleService,
  transferOwnershipService,
  addWorkspaceService,
  removeWorkspaceService,
} = require("../services/organization.service");

// ================= CREATE ORGANIZATION =================

const createOrganization = async (req, res, next) => {
  try {
    const organization = await createOrganizationService(
      req.body,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Organization created successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET MY ORGANIZATIONS =================

const getMyOrganizations = async (req, res, next) => {
  try {
    const organizations = await getMyOrganizationsService(
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: organizations.length,
      organizations,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ORGANIZATION =================

const getOrganizationById = async (req, res, next) => {
  try {
    const organization = await getOrganizationByIdService(
      req.params.organizationId
    );

    res.status(200).json({
      success: true,
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE ORGANIZATION =================

const updateOrganization = async (req, res, next) => {
  try {
    const organization = await updateOrganizationService(
      req.params.organizationId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Organization updated successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE ORGANIZATION =================

const deleteOrganization = async (req, res, next) => {
  try {
    const result = await deleteOrganizationService(
      req.params.organizationId
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ADD MEMBER =================

const addMember = async (req, res, next) => {
  try {
    const { userId, role } = req.body;

    const organization = await addMemberService(
      req.params.organizationId,
      userId,
      role
    );

    res.status(200).json({
      success: true,
      message: "Member added successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= REMOVE MEMBER =================

const removeMember = async (req, res, next) => {
  try {
    const result = await removeMemberService(
      req.params.organizationId,
      req.params.userId
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE MEMBER ROLE =================

const updateMemberRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    const organization = await updateMemberRoleService(
      req.params.organizationId,
      req.params.userId,
      role
    );

    res.status(200).json({
      success: true,
      message: "Member role updated successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= TRANSFER OWNERSHIP =================

const transferOwnership = async (req, res, next) => {
  try {
    const { newOwnerId } = req.body;

    const organization = await transferOwnershipService(
      req.params.organizationId,
      newOwnerId
    );

    res.status(200).json({
      success: true,
      message: "Ownership transferred successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ADD WORKSPACE =================

const addWorkspace = async (req, res, next) => {
  try {
    const { workspaceId } = req.body;

    const organization = await addWorkspaceService(
      req.params.organizationId,
      workspaceId
    );

    res.status(200).json({
      success: true,
      message: "Workspace added successfully",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// ================= REMOVE WORKSPACE =================

const removeWorkspace = async (req, res, next) => {
  try {
    const result = await removeWorkspaceService(
      req.params.organizationId,
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrganization,
  getMyOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
  addMember,
  removeMember,
  updateMemberRole,
  transferOwnership,
  addWorkspace,
  removeWorkspace,
};