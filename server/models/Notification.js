const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "TASK_ASSIGNED",
        "TASK_UPDATED",
        "PROJECT_CREATED",
        "PROJECT_ARCHIVED",
        "WORKSPACE_CREATED",

        // Team Notifications
        "TEAM_INVITED",
        "TEAM_ROLE_UPDATED",
        "TEAM_REMOVED",

        // Workspace Notifications
        "WORKSPACE_UPDATED",
        "WORKSPACE_ARCHIVED",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    link: {
      type: String,
      default: "",
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);