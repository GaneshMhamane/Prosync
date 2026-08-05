const mongoose = require("mongoose");

const aiAssistantSchema = new mongoose.Schema(
  {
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
    },

    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      default: null,
    },

    prompt: {
      type: String,
      required: true,
      trim: true,
    },

    response: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: [
        "DESCRIPTION",
        "SUBTASKS",
        "SUMMARY",
        "PRIORITY",
        "ESTIMATION",
        "SPRINT_PLAN",
        "BUG_ANALYSIS",
      ],
      required: true,
    },

    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    model: {
      type: String,
      default: "gpt-5.5",
    },

    tokensUsed: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model(
  "AIAssistant",
  aiAssistantSchema
);