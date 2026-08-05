const schemas = {
  // =========================
  // COMMON RESPONSES
  // =========================

  SuccessResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: true,
      },
      message: {
        type: "string",
        example: "Operation completed successfully.",
      },
    },
  },

  ErrorResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: false,
      },
      message: {
        type: "string",
        example: "Something went wrong.",
      },
    },
  },

  ValidationError: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: false,
      },
      message: {
        type: "string",
        example: "Validation failed.",
      },
      errors: {
        type: "array",
        items: {
          type: "string",
        },
      },
    },
  },

  // =========================
  // AUTH
  // =========================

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

  LoginResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: true,
      },
      token: {
        type: "string",
        example:
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      },
      user: {
        $ref: "#/components/schemas/User",
      },
    },
  },

  // =========================
  // USER
  // =========================

  User: {
    type: "object",
    properties: {
      _id: {
        type: "string",
        example: "687c4a56d1a2b1d34f56a123",
      },

      name: {
        type: "string",
        example: "John Doe",
      },

      email: {
        type: "string",
        example: "john@example.com",
      },

      avatar: {
        type: "string",
        example:
          "https://cdn.example.com/avatar.png",
      },

      role: {
        type: "string",
        example: "Member",
      },

      isVerified: {
        type: "boolean",
        example: true,
      },

      createdAt: {
        type: "string",
        format: "date-time",
      },

      updatedAt: {
        type: "string",
        format: "date-time",
      },
    },
  },

  // =========================
  // WORKSPACE
  // =========================

  Workspace: {
    type: "object",

    properties: {
      _id: {
        type: "string",
      },

      name: {
        type: "string",
        example: "Development Workspace",
      },

      description: {
        type: "string",
        example: "Workspace for backend team",
      },

      color: {
        type: "string",
        example: "#3B82F6",
      },

      icon: {
        type: "string",
        example: "rocket",
      },

      owner: {
        $ref: "#/components/schemas/User",
      },

      members: {
        type: "array",
        items: {
          type: "object",

          properties: {
            user: {
              $ref: "#/components/schemas/User",
            },

            role: {
              type: "string",
              example: "Admin",
            },
          },
        },
      },

      isArchived: {
        type: "boolean",
        example: false,
      },

      createdAt: {
        type: "string",
        format: "date-time",
      },

      updatedAt: {
        type: "string",
        format: "date-time",
      },
    },
  },

  // =========================
  // PROJECT
  // =========================

  Project: {
    type: "object",

    properties: {
      _id: {
        type: "string",
      },

      workspace: {
        type: "string",
      },

      name: {
        type: "string",
        example: "Project Management Tool",
      },

      description: {
        type: "string",
        example:
          "Enterprise MERN Project Management System",
      },

      key: {
        type: "string",
        example: "PMT",
      },

      status: {
        type: "string",
        example: "Active",
      },

      owner: {
        $ref: "#/components/schemas/User",
      },

      startDate: {
        type: "string",
        format: "date",
      },

      endDate: {
        type: "string",
        format: "date",
      },

      createdAt: {
        type: "string",
        format: "date-time",
      },

      updatedAt: {
        type: "string",
        format: "date-time",
      },
    },
  },
};
// =========================
// TASK
// =========================

schemas.Task = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    project: {
      $ref: "#/components/schemas/Project",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    title: {
      type: "string",
      example: "Implement JWT Authentication",
    },

    description: {
      type: "string",
      example: "Implement secure JWT authentication using Express.",
    },

    status: {
      type: "string",
      example: "In Progress",
    },

    priority: {
      type: "string",
      example: "High",
    },

    assignee: {
      $ref: "#/components/schemas/User",
    },

    reporter: {
      $ref: "#/components/schemas/User",
    },

    dueDate: {
      type: "string",
      format: "date",
    },

    estimatedHours: {
      type: "number",
      example: 12,
    },

    completed: {
      type: "boolean",
      example: false,
    },

    labels: {
      type: "array",
      items: {
        $ref: "#/components/schemas/Label",
      },
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },

    updatedAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// SUBTASK
// =========================

schemas.Subtask = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    title: {
      type: "string",
      example: "Create Login API",
    },

    completed: {
      type: "boolean",
      example: false,
    },

    assignee: {
      $ref: "#/components/schemas/User",
    },
  },
};

// =========================
// COMMENT
// =========================

schemas.Comment = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    task: {
      $ref: "#/components/schemas/Task",
    },

    user: {
      $ref: "#/components/schemas/User",
    },

    message: {
      type: "string",
      example: "Authentication completed successfully.",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// ACTIVITY
// =========================

schemas.Activity = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    user: {
      $ref: "#/components/schemas/User",
    },

    action: {
      type: "string",
      example: "TASK_CREATED",
    },

    entity: {
      type: "string",
      example: "Task",
    },

    entityId: {
      type: "string",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// NOTIFICATION
// =========================

schemas.Notification = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    recipient: {
      $ref: "#/components/schemas/User",
    },

    title: {
      type: "string",
      example: "Task Assigned",
    },

    message: {
      type: "string",
      example: "A new task has been assigned to you.",
    },

    read: {
      type: "boolean",
      example: false,
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// LABEL
// =========================

schemas.Label = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    name: {
      type: "string",
      example: "Bug",
    },

    color: {
      type: "string",
      example: "#EF4444",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};
// =========================
// SPRINT
// =========================

schemas.Sprint = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    project: {
      $ref: "#/components/schemas/Project",
    },

    name: {
      type: "string",
      example: "Sprint 1",
    },

    goal: {
      type: "string",
      example: "Complete authentication module",
    },

    status: {
      type: "string",
      enum: ["Planned", "Active", "Completed"],
      example: "Active",
    },

    startDate: {
      type: "string",
      format: "date",
    },

    endDate: {
      type: "string",
      format: "date",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },

    updatedAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// BOARD
// =========================

schemas.Board = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    project: {
      $ref: "#/components/schemas/Project",
    },

    name: {
      type: "string",
      example: "Development Board",
    },

    columns: {
      type: "array",
      items: {
        type: "string",
        example: "To Do",
      },
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },

    updatedAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// WIKI
// =========================

schemas.Wiki = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    title: {
      type: "string",
      example: "Backend Documentation",
    },

    content: {
      type: "string",
      example: "# API Documentation...",
    },

    author: {
      $ref: "#/components/schemas/User",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },

    updatedAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// ORGANIZATION
// =========================

schemas.Organization = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    name: {
      type: "string",
      example: "ABC Technologies",
    },

    description: {
      type: "string",
      example: "Enterprise Software Company",
    },

    owner: {
      $ref: "#/components/schemas/User",
    },

    members: {
      type: "array",
      items: {
        $ref: "#/components/schemas/User",
      },
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// INVITATION
// =========================

schemas.Invitation = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    email: {
      type: "string",
      example: "member@example.com",
    },

    role: {
      type: "string",
      enum: ["Admin", "Member"],
      example: "Member",
    },

    status: {
      type: "string",
      enum: ["Pending", "Accepted", "Declined"],
      example: "Pending",
    },

    invitedBy: {
      $ref: "#/components/schemas/User",
    },

    expiresAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// EVENT
// =========================

schemas.Event = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    title: {
      type: "string",
      example: "Sprint Planning Meeting",
    },

    description: {
      type: "string",
      example: "Planning tasks for Sprint 2",
    },

    startTime: {
      type: "string",
      format: "date-time",
    },

    endTime: {
      type: "string",
      format: "date-time",
    },

    participants: {
      type: "array",
      items: {
        $ref: "#/components/schemas/User",
      },
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};
// =========================
// AUTOMATION
// =========================

schemas.Automation = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    name: {
      type: "string",
      example: "Auto Assign Bug",
    },

    trigger: {
      type: "string",
      example: "TASK_CREATED",
    },

    action: {
      type: "string",
      example: "ASSIGN_USER",
    },

    enabled: {
      type: "boolean",
      example: true,
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// AI ASSISTANT
// =========================

schemas.AIHistory = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    user: {
      $ref: "#/components/schemas/User",
    },

    prompt: {
      type: "string",
      example: "Summarize today's completed tasks.",
    },

    response: {
      type: "string",
      example: "Today's completed tasks include...",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// AUDIT LOG
// =========================

schemas.AuditLog = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    user: {
      $ref: "#/components/schemas/User",
    },

    action: {
      type: "string",
      example: "PROJECT_UPDATED",
    },

    resource: {
      type: "string",
      example: "Project",
    },

    resourceId: {
      type: "string",
    },

    ipAddress: {
      type: "string",
      example: "127.0.0.1",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// TIME ENTRY
// =========================

schemas.TimeEntry = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    task: {
      $ref: "#/components/schemas/Task",
    },

    user: {
      $ref: "#/components/schemas/User",
    },

    hours: {
      type: "number",
      example: 5.5,
    },

    description: {
      type: "string",
      example: "Implemented authentication module.",
    },

    date: {
      type: "string",
      format: "date",
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// REPORT
// =========================

schemas.Report = {
  type: "object",

  properties: {
    totalProjects: {
      type: "integer",
      example: 12,
    },

    totalTasks: {
      type: "integer",
      example: 250,
    },

    completedTasks: {
      type: "integer",
      example: 180,
    },

    pendingTasks: {
      type: "integer",
      example: 70,
    },

    overdueTasks: {
      type: "integer",
      example: 8,
    },

    productivity: {
      type: "number",
      example: 92.5,
    },
  },
};

// =========================
// SEARCH RESULT
// =========================

schemas.SearchResponse = {
  type: "object",

  properties: {
    users: {
      type: "array",
      items: {
        $ref: "#/components/schemas/User",
      },
    },

    workspaces: {
      type: "array",
      items: {
        $ref: "#/components/schemas/Workspace",
      },
    },

    projects: {
      type: "array",
      items: {
        $ref: "#/components/schemas/Project",
      },
    },

    tasks: {
      type: "array",
      items: {
        $ref: "#/components/schemas/Task",
      },
    },
  },
};

// =========================
// DASHBOARD
// =========================

schemas.Dashboard = {
  type: "object",

  properties: {
    totalProjects: {
      type: "integer",
      example: 15,
    },

    totalTasks: {
      type: "integer",
      example: 350,
    },

    completedTasks: {
      type: "integer",
      example: 275,
    },

    activeSprints: {
      type: "integer",
      example: 4,
    },

    pendingInvitations: {
      type: "integer",
      example: 3,
    },

    recentActivities: {
      type: "array",
      items: {
        $ref: "#/components/schemas/Activity",
      },
    },
  },
};

// =========================
// CHAT MESSAGE
// =========================

schemas.Chat = {
  type: "object",

  properties: {
    _id: {
      type: "string",
    },

    workspace: {
      $ref: "#/components/schemas/Workspace",
    },

    sender: {
      $ref: "#/components/schemas/User",
    },

    message: {
      type: "string",
      example: "Please review the latest PR.",
    },

    attachments: {
      type: "array",
      items: {
        type: "string",
      },
    },

    createdAt: {
      type: "string",
      format: "date-time",
    },
  },
};

// =========================
// HEALTH
// =========================

schemas.Health = {
  type: "object",

  properties: {
    success: {
      type: "boolean",
      example: true,
    },

    status: {
      type: "string",
      example: "OK",
    },

    uptime: {
      type: "number",
      example: 15420.35,
    },

    timestamp: {
      type: "string",
      format: "date-time",
    },

    environment: {
      type: "string",
      example: "development",
    },
  },
};
module.exports = schemas;