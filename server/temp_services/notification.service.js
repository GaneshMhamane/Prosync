const Notification = require("../models/Notification");
const { getIO } = require("../socketManager");

// ================= CREATE NOTIFICATION =================

const createNotificationService = async ({
  receiver,
  sender,
  type,
  title,
  message,
  link = "",
}) => {

  console.log("🔥 Notification Service Called");

  console.log({
    receiver,
    sender,
    title,
  });

  // Create notification
  await Notification.create({
    receiver,
    sender,
    type,
    title,
    message,
    link,
  });

  // Fetch populated notification
  const notification = await Notification.findOne({
    receiver,
  })
    .sort({ createdAt: -1 })
    .populate("receiver", "firstName lastName email")
    .populate("sender", "firstName lastName email");

  // ================= SOCKET EMIT =================

  try {
    const io = getIO();

    io.to(`user:${receiver}`).emit(
      "notification",
      notification
    );

    console.log(
      `📢 Notification sent to user:${receiver}`
    );

  } catch (error) {

    console.error(
      "Socket Notification Error:",
      error.message
    );

  }

  return notification;
};

// ================= GET USER NOTIFICATIONS =================

const getNotificationsService = async (userId) => {
  return await Notification.find({
    receiver: userId,
  })
    .populate("sender", "firstName lastName email")
    .sort({
      createdAt: -1,
    });
};

// ================= GET UNREAD COUNT =================

const getUnreadCountService = async (userId) => {
  return await Notification.countDocuments({
    receiver: userId,
    isRead: false,
  });
};

// ================= MARK AS READ =================

const markAsReadService = async (
  notificationId,
  userId
) => {
  return await Notification.findOneAndUpdate(
    {
      _id: notificationId,
      receiver: userId,
    },
    {
      isRead: true,
    },
    {
      new: true,
    }
  );
};

// ================= MARK ALL AS READ =================

const markAllAsReadService = async (userId) => {
  await Notification.updateMany(
    {
      receiver: userId,
      isRead: false,
    },
    {
      isRead: true,
    }
  );

  return true;
};

// ================= DELETE =================

const deleteNotificationService = async (
  notificationId,
  userId
) => {
  return await Notification.findOneAndDelete({
    _id: notificationId,
    receiver: userId,
  });
};

module.exports = {
  createNotificationService,
  getNotificationsService,
  getUnreadCountService,
  markAsReadService,
  markAllAsReadService,
  deleteNotificationService,
};