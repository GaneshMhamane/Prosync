const express = require("express");

const {
  inviteMember,
  getMembers,
  updateRole,
  removeMember,
} = require("../controllers/team.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Team
 *   description: Team Management APIs
 */

// ================= INVITE MEMBER =================

router.post(
  "/invite",
  protect,
  authorize("Owner", "Admin"),
  inviteMember
);

// ================= GET MEMBERS =================

router.get(
  "/workspace/:workspaceId",
  protect,
  authorize("Owner", "Admin", "Member", "Guest"),
  getMembers
);

// ================= UPDATE ROLE =================

router.patch(
  "/:id/role",
  protect,
  authorize("Owner"),
  updateRole
);

// ================= REMOVE MEMBER =================

router.delete(
  "/:id",
  protect,
  authorize("Owner"),
  removeMember
);

module.exports = router;