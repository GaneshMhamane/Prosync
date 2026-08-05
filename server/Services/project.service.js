const Project = require("../models/Project");
const Workspace = require("../models/Workspace");
const ApiError = require("../utils/ApiError");

// ================= CREATE PROJECT =================

const createProjectService = async (projectData, userId) => {
  const {
    name,
    description,
    workspaceId,
    workspace,
    status,
    color,
    icon,
    startDate,
    endDate,
  } = projectData;

  const workspaceRef = workspaceId || workspace;

  if (!name) {
    throw new ApiError(400, "Project name is required");
  }

  if (!workspaceRef) {
    throw new ApiError(400, "Workspace is required");
  }

  const existingWorkspace = await Workspace.findById(workspaceRef);

  if (!existingWorkspace) {
    throw new ApiError(404, "Workspace not found");
  }

  if (existingWorkspace.isArchived) {
    throw new ApiError(400, "Workspace is archived");
  }

  const member = existingWorkspace.members.find(
    (m) => m.user.toString() === userId.toString()
  );

  if (!member) {
    throw new ApiError(
      403,
      "Only workspace members can create projects"
    );
  }

  const project = await Project.create({
    name,
    description,
    workspace: workspaceRef,
    owner: userId,
    members: [
      {
        user: userId,
        role: "Owner",
      },
    ],
    status,
    color,
    icon,
    startDate,
    endDate,
  });

  return await Project.findById(project._id)
    .populate("owner", "firstName lastName email")
    .populate("workspace", "name")
    .populate("members.user", "firstName lastName email");
};

// ================= GET MY PROJECTS =================

const getMyProjectsService = async (userId) => {
  return await Project.find({
    "members.user": userId,
    isArchived: false,
  })
    .populate("owner", "firstName lastName email")
    .populate("workspace", "name")
    .populate("members.user", "firstName lastName email");
};

// ================= GET PROJECT BY ID =================

const getProjectByIdService = async (projectId, userId) => {
  const project = await Project.findById(projectId)
    .populate("owner", "firstName lastName email")
    .populate("workspace", "name")
    .populate("members.user", "firstName lastName email");

  if (!project || project.isArchived) {
    throw new ApiError(404, "Project not found");
  }

  const member = project.members.find(
    (m) => m.user._id.toString() === userId.toString()
  );

  if (!member) {
    throw new ApiError(403, "Access denied");
  }

  return project;
};

// ================= UPDATE PROJECT =================

const updateProjectService = async (projectId, data, userId) => {
  const project = await Project.findById(projectId);

  if (!project || project.isArchived) {
    throw new ApiError(404, "Project not found");
  }

  if (project.owner.toString() !== userId.toString()) {
    throw new ApiError(403, "Only owner can update project");
  }

  Object.assign(project, data);

  await project.save();

  return await Project.findById(projectId)
    .populate("owner", "firstName lastName email")
    .populate("workspace", "name")
    .populate("members.user", "firstName lastName email");
};

// ================= ARCHIVE PROJECT =================

const archiveProjectService = async (projectId, userId) => {
  const project = await Project.findById(projectId);

  if (!project || project.isArchived) {
    throw new ApiError(404, "Project not found");
  }

  if (project.owner.toString() !== userId.toString()) {
    throw new ApiError(403, "Only owner can archive project");
  }

  project.isArchived = true;

  await project.save();

  return project;
};

module.exports = {
  createProjectService,
  getMyProjectsService,
  getProjectByIdService,
  updateProjectService,
  archiveProjectService,
};