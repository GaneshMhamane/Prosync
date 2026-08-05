const {
  sendInvitationService,
  getPendingInvitationsService,
  acceptInvitationService,
  rejectInvitationService,
  cancelInvitationService,
} = require("../services/invitation.service");

// ================= SEND INVITATION =================

const sendInvitation = async (req, res, next) => {
  try {
    const { workspaceId, email } = req.body;

    const result = await sendInvitationService(
      workspaceId,
      email,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Invitation created successfully",
      invitation: result.invitation,
      inviteLink: result.inviteLink,
    });
  } catch (err) {
    next(err);
  }
};

// ================= GET PENDING INVITATIONS =================

const getPendingInvitations = async (req, res, next) => {
  try {
    const { workspaceId } = req.params;

    const invitations = await getPendingInvitationsService(
      workspaceId
    );

    res.status(200).json({
      success: true,
      count: invitations.length,
      invitations,
    });
  } catch (err) {
    next(err);
  }
};

// ================= ACCEPT INVITATION =================

const acceptInvitation = async (req, res, next) => {
  try {
    const { token } = req.params;

    const workspace = await acceptInvitationService(
      token,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Invitation accepted successfully",
      workspace,
    });
  } catch (err) {
    next(err);
  }
};

// ================= REJECT INVITATION =================

const rejectInvitation = async (req, res, next) => {
  try {
    const { token } = req.params;

    const invitation = await rejectInvitationService(token);

    res.status(200).json({
      success: true,
      message: "Invitation rejected successfully",
      invitation,
    });
  } catch (err) {
    next(err);
  }
};

// ================= CANCEL INVITATION =================

const cancelInvitation = async (req, res, next) => {
  try {
    const { invitationId } = req.params;

    const result = await cancelInvitationService(invitationId);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  sendInvitation,
  getPendingInvitations,
  acceptInvitation,
  rejectInvitation,
  cancelInvitation,
};