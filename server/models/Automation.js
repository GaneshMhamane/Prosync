const mongoose = require("mongoose");

const automationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      default: null,
      index: true,
    },

    trigger: {
      type: {
        type: String,
        enum: [
          "TASK_CREATED",
          "TASK_UPDATED",
          "TASK_COMPLETED",
          "TASK_DELETED",
          "TASK_ASSIGNED",
          "STATUS_CHANGED",
          "PRIORITY_CHANGED",
          "SPRINT_STARTED",
          "SPRINT_COMPLETED",
          "DUE_DATE_REACHED",
        ],
        required: true,
      },

      field: {
        type: String,
        default: "",
      },

      from: {
        type: String,
        default: "",
      },

      to: {
        type: String,
        default: "",
      },
    },

    actions: [
      {
        type: {
          type: String,
          enum: [
            "CHANGE_STATUS",
            "CHANGE_PRIORITY",
            "ASSIGN_USER",
            "ADD_COMMENT",
            "SEND_NOTIFICATION",
            "CREATE_ACTIVITY",
          ],
          required: true,
        },

        value: {
          type: String,
          default: "",
        },
      },
    ],

    isEnabled: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model(
  "Automation",
  automationSchema
);