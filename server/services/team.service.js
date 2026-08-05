const Team = require("../models/Team");
const Workspace = require("../models/Workspace");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");

const {
  createNotificationService,
} = require("./notification.service");

// ================= INVITE MEMBER =================

const inviteMemberService = async (
  workspaceId,
  email,
  role,
  invitedBy
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace || workspace.isArchived) {
    throw new ApiError(404, "Workspace not found");
  }

  const inviter = workspace.members.find(
    (m) => m.user.toString() === invitedBy.toString()
  );

  if (!inviter) {
    throw new ApiError(
      403,
      "You are not a workspace member"
    );
  }

  if (
    inviter.role !== "Owner" &&
    inviter.role !== "Admin"
  ) {
    throw new ApiError(
      403,
      "Only Owner or Admin can invite members"
    );
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new ApiError(
      404,
      "User not found"
    );
  }

  const existingMember = await Team.findOne({
    workspace: workspaceId,
    user: user._id,
  });

  if (existingMember) {
    throw new ApiError(
      400,
      "User is already a team member"
    );
  }

  const member = await Team.create({
    workspace: workspaceId,
    user: user._id,
    role: role || "Member",
    invitedBy,
  });

  workspace.members.push({
    user: user._id,
    role: role || "Member",
  });

  await workspace.save();

  // ================= CREATE NOTIFICATION =================

  await createNotificationService({
    receiver: user._id,
    sender: invitedBy,
    type: "TEAM_INVITED",
    title: "Workspace Invitation",
    message: `You have been added to "${workspace.name}" as ${
      role || "Member"
    }.`,
    link: `/workspaces/${workspace._id}`,
  });

  return await Team.findById(member._id)
    .populate(
      "user",
      "firstName lastName email"
    )
    .populate(
      "invitedBy",
      "firstName lastName email"
    );
};

// ================= GET MEMBERS =================

const getMembersService = async (
  workspaceId
) => {
  const workspace =
    await Workspace.findById(
      workspaceId
    ).populate(
      "members.user",
      "firstName lastName email"
    );

  if (!workspace) {
    throw new ApiError(
      404,
      "Workspace not found"
    );
  }

  return workspace.members;
};

// ================= UPDATE ROLE =================

const updateRoleService = async (
  memberId,
  role
) => {
  const member = await Team.findById(memberId);

  if (!member) {
    throw new ApiError(
      404,
      "Member not found"
    );
  }

  member.role = role;

  await member.save();

  await Workspace.updateOne(
    {
      _id: member.workspace,
      "members.user": member.user,
    },
    {
      $set: {
        "members.$.role": role,
      },
    }
  );

  await createNotificationService({
    receiver: member.user,
    sender: member.user,
    type: "TEAM_ROLE_UPDATED",
    title: "Role Updated",
    message: `Your role has been changed to "${role}".`,
    link: "/team",
  });

  return await Team.findById(member._id)
    .populate(
      "user",
      "firstName lastName email"
    );
};

// ================= REMOVE MEMBER =================

const removeMemberService = async (
  memberId
) => {
  const member = await Team.findById(memberId);

  if (!member) {
    throw new ApiError(
      404,
      "Member not found"
    );
  }

  member.isActive = false;

  await member.save();

  await Workspace.updateOne(
    {
      _id: member.workspace,
    },
    {
      $pull: {
        members: {
          user: member.user,
        },
      },
    }
  );

  await createNotificationService({
    receiver: member.user,
    sender: member.user,
    type: "TEAM_REMOVED",
    title: "Removed From Workspace",
    message:
      "You have been removed from the workspace.",
    link: "/workspaces",
  });

  return member;
};

module.exports = {
  inviteMemberService,
  getMembersService,
  updateRoleService,
  removeMemberService,
};