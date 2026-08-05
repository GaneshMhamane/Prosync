const Workspace = require("../models/Workspace");

const authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      const workspaceId =
        req.params.workspaceId ||
        req.body.workspaceId ||
        req.body.workspace;

      if (!workspaceId) {
        return res.status(400).json({
          success: false,
          message: "Workspace ID is required",
        });
      }

      const workspace = await Workspace.findById(workspaceId);

      if (!workspace) {
        return res.status(404).json({
          success: false,
          message: "Workspace not found",
        });
      }

      const member = workspace.members.find(
        (m) => m.user.toString() === req.user._id.toString()
      );

      if (!member) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      if (!roles.includes(member.role)) {
        return res.status(403).json({
          success: false,
          message: "Insufficient permissions",
        });
      }

      req.workspaceRole = member.role;
      req.workspace = workspace;

      next();
    } catch (err) {
      next(err);
    }
  };
};

module.exports = authorize;