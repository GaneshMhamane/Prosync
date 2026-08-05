const {
  inviteMemberService,
  getMembersService,
  updateRoleService,
  removeMemberService,
} = require("../services/team.service");

// ================= INVITE MEMBER =================

const inviteMember = async (req, res, next) => {
  try {
    const { workspaceId, email, role } = req.body;

    const member = await inviteMemberService(
      workspaceId,
      email,
      role,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Member invited successfully",
      member,
    });
  } catch (error) {
    console.error("INVITE MEMBER ERROR:", error);
    next(error);
  }
};

// ================= GET MEMBERS =================

const getMembers = async (req, res, next) => {
  try {
    const members = await getMembersService(
      req.params.workspaceId
    );

    res.status(200).json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    console.error("GET MEMBERS ERROR:", error);
    next(error);
  }
};

// ================= UPDATE ROLE =================

const updateRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    const member = await updateRoleService(
      req.params.id,
      role
    );

    res.status(200).json({
      success: true,
      message: "Role updated successfully",
      member,
    });
  } catch (error) {
    console.error("UPDATE ROLE ERROR:", error);
    next(error);
  }
};

// ================= REMOVE MEMBER =================

const removeMember = async (req, res, next) => {
  try {
    await removeMemberService(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Member removed successfully",
    });
  } catch (error) {
    console.error("REMOVE MEMBER ERROR:", error);
    next(error);
  }
};

module.exports = {
  inviteMember,
  getMembers,
  updateRole,
  removeMember,
};