const Invitation = require("../models/Invitation");
const Workspace = require("../models/Workspace");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const crypto = require("crypto");

// ================= SEND INVITATION =================

const sendInvitationService = async (
  workspaceId,
  email,
  invitedBy
) => {
  const workspace = await Workspace.findById(workspaceId);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  // Check if user is already a member
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const member = workspace.members.find(
      (m) => m.user.toString() === existingUser._id.toString()
    );

    if (member) {
      throw new ApiError(400, "User is already a workspace member");
    }
  }

  // Check for existing pending invitation
  const pendingInvite = await Invitation.findOne({
    workspace: workspaceId,
    email,
    status: "Pending",
  });

  if (pendingInvite) {
    throw new ApiError(400, "Invitation already sent");
  }

  // Generate secure token
  const token = crypto.randomBytes(32).toString("hex");

  // Create invitation
  const invitation = await Invitation.create({
    workspace: workspaceId,
    email,
    token,
    invitedBy,
  });

  // Return invitation link instead of sending email
  const inviteLink = `http://localhost:5000/api/invitations/accept/${token}`;

  return {
    invitation,
    inviteLink,
  };
};

// ================= GET PENDING INVITATIONS =================

const getPendingInvitationsService = async (workspaceId) => {
  return await Invitation.find({
    workspace: workspaceId,
    status: "Pending",
  })
    .populate("invitedBy", "firstName lastName email")
    .sort({ createdAt: -1 });
};

// ================= ACCEPT INVITATION =================

const acceptInvitationService = async (token, userId) => {
  const invitation = await Invitation.findOne({
    token,
    status: "Pending",
  });

  if (!invitation) {
    throw new ApiError(404, "Invitation not found");
  }

  // Check expiration
  if (new Date() > invitation.expiresAt) {
    invitation.status = "Expired";
    await invitation.save();

    throw new ApiError(400, "Invitation has expired");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Ensure invitation belongs to logged-in user
  if (user.email !== invitation.email) {
    throw new ApiError(
      403,
      "This invitation belongs to another email address"
    );
  }

  const workspace = await Workspace.findById(invitation.workspace);

  if (!workspace) {
    throw new ApiError(404, "Workspace not found");
  }

  // Prevent duplicate members
  const alreadyMember = workspace.members.find(
    (member) => member.user.toString() === user._id.toString()
  );

  if (!alreadyMember) {
    workspace.members.push({
      user: user._id,
      role: "Member",
    });

    await workspace.save();
  }

  invitation.status = "Accepted";
  await invitation.save();

  return workspace;
};

// ================= REJECT INVITATION =================

const rejectInvitationService = async (token) => {
  const invitation = await Invitation.findOne({
    token,
    status: "Pending",
  });

  if (!invitation) {
    throw new ApiError(404, "Invitation not found");
  }

  invitation.status = "Rejected";

  await invitation.save();

  return invitation;
};

// ================= CANCEL INVITATION =================

const cancelInvitationService = async (invitationId) => {
  const invitation = await Invitation.findById(invitationId);

  if (!invitation) {
    throw new ApiError(404, "Invitation not found");
  }

  await invitation.deleteOne();

  return {
    message: "Invitation cancelled successfully",
  };
};

module.exports = {
  sendInvitationService,
  getPendingInvitationsService,
  acceptInvitationService,
  rejectInvitationService,
  cancelInvitationService,
};