const Attachment = require("../models/Attachment");
const Task = require("../models/Task");

const uploadAttachmentService = async (
  taskId,
  file,
  userId
) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  const attachment = await Attachment.create({
    task: taskId,
    uploadedBy: userId,
    originalName: file.originalname,
    fileName: file.filename,
    filePath: file.path,
    fileType: file.mimetype,
    fileSize: file.size,
  });

  return attachment;
};

const getAttachmentsService = async (taskId) => {
  return await Attachment.find({
    task: taskId,
    isDeleted: false,
  })
    .populate("uploadedBy", "firstName lastName email")
    .sort({ createdAt: -1 });
};

const deleteAttachmentService = async (id) => {
  const attachment = await Attachment.findById(id);

  if (!attachment) {
    throw new Error("Attachment not found");
  }

  attachment.isDeleted = true;

  await attachment.save();

  return attachment;
};

module.exports = {
  uploadAttachmentService,
  getAttachmentsService,
  deleteAttachmentService,
};