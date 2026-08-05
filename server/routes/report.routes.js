const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  dashboardReport,
  taskStatusReport,
  projectProgressReport,
  recentTasksReport,
} = require("../controllers/report.controller");

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Reports & Analytics APIs
 */

// ================= DASHBOARD =================

router.get(
  "/dashboard",
  protect,
  dashboardReport
);

// ================= TASK STATUS =================

router.get(
  "/task-status",
  protect,
  taskStatusReport
);

// ================= PROJECT PROGRESS =================

router.get(
  "/project-progress",
  protect,
  projectProgressReport
);

// ================= RECENT TASKS =================

router.get(
  "/recent-tasks",
  protect,
  recentTasksReport
);

module.exports = router;