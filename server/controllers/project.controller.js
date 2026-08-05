const {
  createProjectService,
  getMyProjectsService,
  getProjectByIdService,
  updateProjectService,
  archiveProjectService,
} = require("../services/project.service");

// ================= CREATE PROJECT =================

const createProject = async (req, res, next) => {
  try {
    const project = await createProjectService(req.body, req.user._id);

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET MY PROJECTS =================

const getMyProjects = async (req, res, next) => {
  try {
    const projects = await getMyProjectsService(req.user._id);

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET PROJECT BY ID =================

const getProjectById = async (req, res, next) => {
  try {
    const project = await getProjectByIdService(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= UPDATE PROJECT =================

const updateProject = async (req, res, next) => {
  try {
    const project = await updateProjectService(
      req.params.id,
      req.body,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    next(error);
  }
};

// ================= ARCHIVE PROJECT =================

const archiveProject = async (req, res, next) => {
  try {
    await archiveProjectService(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Project archived successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getMyProjects,
  getProjectById,
  updateProject,
  archiveProject,
};