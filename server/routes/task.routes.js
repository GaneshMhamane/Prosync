const express = require("express");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  archiveTask,
} = require("../controllers/task.controller");

const protect = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task Management APIs
 */

// ================= CREATE TASK =================

router.post(
  "/",
  protect,
  createTask
);

// ================= GET ALL TASKS =================

router.get(
  "/",
  protect,
  getTasks
);

// ================= GET TASK BY ID =================

router.get(
  "/:id",
  protect,
  getTaskById
);

// ================= UPDATE TASK =================

router.put(
  "/:id",
  protect,
  updateTask
);

// ================= ARCHIVE TASK =================

router.delete(
  "/:id",
  protect,
  archiveTask
);

module.exports = router;