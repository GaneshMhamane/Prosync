const {
  createNotificationService,
  getNotificationsService,
  getUnreadCountService,
  markAsReadService,
  markAllAsReadService,
  deleteNotificationService,
} = require("../services/notification.service");

// ================= GET NOTIFICATIONS =================

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await getNotificationsService(
      req.user._id
    );

    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (error) {
    next(error);
  }
};

// ================= GET UNREAD COUNT =================

const getUnreadCount = async (req, res, next) => {
  try {
    const count = await getUnreadCountService(
      req.user._id
    );

    res.status(200).json({
      success: true,
      count,
    });
  } catch (error) {
    next(error);
  }
};

// ================= MARK AS READ =================

const markAsRead = async (req, res, next) => {
  try {
    const notification = await markAsReadService(
      req.params.id,
      req.user._id
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification marked as read",
      notification,
    });
  } catch (error) {
    next(error);
  }
};

// ================= MARK ALL AS READ =================

const markAllAsRead = async (req, res, next) => {
  try {
    await markAllAsReadService(req.user._id);

    res.status(200).json({
      success: true,
      message: "All notifications marked as read",
    });
  } catch (error) {
    next(error);
  }
};

// ================= DELETE =================

const deleteNotification = async (req, res, next) => {
  try {
    const notification = await deleteNotificationService(
      req.params.id,
      req.user._id
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ================= CREATE (Internal Use) =================

const createNotification = async (req, res, next) => {
  try {
    const notification = await createNotificationService(req.body);

    res.status(201).json({
      success: true,
      notification,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createNotification,
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};