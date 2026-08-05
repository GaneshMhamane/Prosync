const {
  uploadAttachmentService,
  getAttachmentsService,
  deleteAttachmentService,
} = require("../services/attachment.service");

// ================= UPLOAD ATTACHMENT =================

const uploadAttachment = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a file",
      });
    }

    const attachment = await uploadAttachmentService(
      req.params.taskId,
      req.file,
      req.user._id
    );

    res.status(201).json({
      success: true,
      message: "Attachment uploaded successfully",
      attachment,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET ATTACHMENTS =================

const getAttachments = async (req, res, next) => {
  try {
    const attachments = await getAttachmentsService(
      req.params.taskId
    );

    res.status(200).json({
      success: true,
      count: attachments.length,
      attachments,
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE ATTACHMENT =================

const deleteAttachment = async (req, res, next) => {
  try {
    const attachment = await deleteAttachmentService(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Attachment deleted successfully",
      attachment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadAttachment,
  getAttachments,
  deleteAttachment,
};