const express = require("express");

const {
  createProject,
  getMyProjects,
  getProjectById,
  updateProject,
  archiveProject,
} = require("../controllers/project.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Project Management APIs
 */

// ================= CREATE PROJECT =================
// Request body contains workspaceId, so RBAC works here.
router.post(
  "/",
  protect,
  authorize("Owner", "Admin", "Member"),
  createProject
);

// ================= GET MY PROJECTS =================

router.get(
  "/",
  protect,
  getMyProjects
);

// ================= GET PROJECT BY ID =================

router.get(
  "/:id",
  protect,
  getProjectById
);

// ================= UPDATE PROJECT =================
// Do not use authorize() here yet because only :id is available.
router.put(
  "/:id",
  protect,
  updateProject
);

// ================= ARCHIVE PROJECT =================
// Do not use authorize() here yet because only :id is available.
router.delete(
  "/:id",
  protect,
  archiveProject
);

module.exports = router;