const Organization = require("../models/Organization");
const Workspace = require("../models/Workspace");
const ApiError = require("../utils/ApiError");

// ================= CREATE ORGANIZATION =================

const createOrganizationService = async (data, userId) => {
  const {
    name,
    description,
    logo,
    website,
  } = data;

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

  const existing = await Organization.findOne({ slug });

  if (existing) {
    throw new ApiError(400, "Organization already exists");
  }

  const organization = await Organization.create({
    name,
    slug,
    description,
    logo,
    website,
    owner: userId,
    members: [
      {
        user: userId,
        role: "Owner",
      },
    ],
  });

  return Organization.findById(organization._id)
    .populate("owner", "firstName lastName email");
};

// ================= GET MY ORGANIZATIONS =================

const getMyOrganizationsService = async (userId) => {
  return Organization.find({
    "members.user": userId,
    isArchived: false,
  })
    .populate("owner", "firstName lastName")
    .sort({ createdAt: -1 });
};

// ================= GET ORGANIZATION =================

const getOrganizationByIdService = async (
  organizationId
) => {
  const organization =
    await Organization.findById(organizationId)
      .populate("owner", "firstName lastName email")
      .populate(
        "members.user",
        "firstName lastName email avatar"
      )
      .populate("workspaces", "name description");

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  return organization;
};

// ================= UPDATE ORGANIZATION =================

const updateOrganizationService = async (
  organizationId,
  data
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  Object.assign(organization, data);

  if (data.name) {
    organization.slug = data.name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");
  }

  await organization.save();

  return organization;
};

// ================= DELETE ORGANIZATION =================

const deleteOrganizationService = async (
  organizationId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  organization.isArchived = true;

  await organization.save();

  return {
    message: "Organization archived successfully",
  };
};

// ================= ADD MEMBER =================

const addMemberService = async (
  organizationId,
  userId,
  role = "Member"
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  const alreadyMember =
    organization.members.find(
      (member) =>
        member.user.toString() === userId.toString()
    );

  if (alreadyMember) {
    throw new ApiError(
      400,
      "User is already a member"
    );
  }

  organization.members.push({
    user: userId,
    role,
  });

  await organization.save();

  return organization.populate(
    "members.user",
    "firstName lastName email"
  );
};

// ================= REMOVE MEMBER =================

const removeMemberService = async (
  organizationId,
  userId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  organization.members =
    organization.members.filter(
      (member) =>
        member.user.toString() !== userId.toString()
    );

  await organization.save();

  return {
    message: "Member removed successfully",
  };
};

// ================= UPDATE MEMBER ROLE =================

const updateMemberRoleService = async (
  organizationId,
  userId,
  role
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  const member =
    organization.members.find(
      (member) =>
        member.user.toString() === userId.toString()
    );

  if (!member) {
    throw new ApiError(
      404,
      "Member not found"
    );
  }

  member.role = role;

  await organization.save();

  return organization;
};

// ================= TRANSFER OWNERSHIP =================

const transferOwnershipService = async (
  organizationId,
  newOwnerId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  organization.owner = newOwnerId;

  organization.members.forEach((member) => {
    if (
      member.user.toString() === newOwnerId.toString()
    ) {
      member.role = "Owner";
    } else if (member.role === "Owner") {
      member.role = "Admin";
    }
  });

  await organization.save();

  return organization;
};

// ================= ADD WORKSPACE =================

const addWorkspaceService = async (
  organizationId,
  workspaceId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  const workspace =
    await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(
      404,
      "Workspace not found"
    );
  }

  if (
    !organization.workspaces.includes(workspaceId)
  ) {
    organization.workspaces.push(workspaceId);
  }

  await organization.save();

  return organization.populate(
    "workspaces",
    "name description"
  );
};

// ================= REMOVE WORKSPACE =================

const removeWorkspaceService = async (
  organizationId,
  workspaceId
) => {
  const organization =
    await Organization.findById(organizationId);

  if (!organization) {
    throw new ApiError(
      404,
      "Organization not found"
    );
  }

  organization.workspaces =
    organization.workspaces.filter(
      (id) => id.toString() !== workspaceId.toString()
    );

  await organization.save();

  return {
    message:
      "Workspace removed successfully",
  };
};

module.exports = {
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
};