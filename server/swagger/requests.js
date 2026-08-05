const requests = {

  // =========================
  // AUTH
  // =========================

  RegisterRequest: {
    type: "object",
    required: ["name", "email", "password"],
    properties: {
      name: {
        type: "string",
        example: "John Doe",
      },
      email: {
        type: "string",
        example: "john@example.com",
      },
      password: {
        type: "string",
        example: "Password@123",
      },
    },
  },

  LoginRequest: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: {
        type: "string",
        example: "john@example.com",
      },
      password: {
        type: "string",
        example: "Password@123",
      },
    },
  },

  // =========================
  // WORKSPACE
  // =========================

  CreateWorkspaceRequest: {
    type: "object",
    required: ["name"],
    properties: {
      name: {
        type: "string",
        example: "Development Workspace",
      },
      description: {
        type: "string",
        example: "Workspace for Backend Team",
      },
      color: {
        type: "string",
        example: "#3B82F6",
      },
      icon: {
        type: "string",
        example: "rocket",
      },
    },
  },

  UpdateWorkspaceRequest: {
    type: "object",
    properties: {
      name: {
        type: "string",
      },
      description: {
        type: "string",
      },
      color: {
        type: "string",
      },
      icon: {
        type: "string",
      },
    },
  },

  // =========================
  // PROJECT
  // =========================

  CreateProjectRequest: {
    type: "object",
    required: ["workspaceId", "name"],
    properties: {
      workspaceId: {
        type: "string",
      },
      name: {
        type: "string",
        example: "Project Management Tool",
      },
      description: {
        type: "string",
      },
      key: {
        type: "string",
        example: "PMT",
      },
      startDate: {
        type: "string",
        format: "date",
      },
      endDate: {
        type: "string",
        format: "date",
      },
    },
  },

  UpdateProjectRequest: {
    type: "object",
    properties: {
      name: {
        type: "string",
      },
      description: {
        type: "string",
      },
      status: {
        type: "string",
      },
      startDate: {
        type: "string",
      },
      endDate: {
        type: "string",
      },
    },
  },

  // =========================
  // TASK
  // =========================

  CreateTaskRequest: {
    type: "object",
    required: [
      "projectId",
      "title"
    ],
    properties: {
      projectId: {
        type: "string",
      },
      title: {
        type: "string",
        example: "Implement Authentication",
      },
      description: {
        type: "string",
      },
      priority: {
        type: "string",
        example: "High",
      },
      assignee: {
        type: "string",
      },
      dueDate: {
        type: "string",
        format: "date",
      },
    },
  },

  UpdateTaskRequest: {
    type: "object",
    properties: {
      title: {
        type: "string",
      },
      description: {
        type: "string",
      },
      status: {
        type: "string",
      },
      priority: {
        type: "string",
      },
      assignee: {
        type: "string",
      },
      dueDate: {
        type: "string",
      },
    },
  },

  // =========================
  // COMMENT
  // =========================

  CreateCommentRequest: {
    type: "object",
    required: ["message"],
    properties: {
      message: {
        type: "string",
        example: "Looks good to me.",
      },
    },
  },

  // =========================
  // LABEL
  // =========================

  CreateLabelRequest: {
    type: "object",
    required: ["name"],
    properties: {
      name: {
        type: "string",
        example: "Bug",
      },
      color: {
        type: "string",
        example: "#EF4444",
      },
    },
  },

  // =========================
  // SPRINT
  // =========================

  CreateSprintRequest: {
    type: "object",
    required: [
      "projectId",
      "name"
    ],
    properties: {
      projectId: {
        type: "string",
      },
      name: {
        type: "string",
      },
      goal: {
        type: "string",
      },
      startDate: {
        type: "string",
        format: "date",
      },
      endDate: {
        type: "string",
        format: "date",
      },
    },
  },

  // =========================
  // EVENT
  // =========================

  CreateEventRequest: {
    type: "object",
    required: [
      "title",
      "startTime"
    ],
    properties: {
      title: {
        type: "string",
      },
      description: {
        type: "string",
      },
      startTime: {
        type: "string",
        format: "date-time",
      },
      endTime: {
        type: "string",
        format: "date-time",
      },
    },
  },

};

module.exports = requests;