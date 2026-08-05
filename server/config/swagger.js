const swaggerJsDoc = require("swagger-jsdoc");
const path = require("path");

const schemas = require("../swagger/schemas");
const requests = require("../swagger/requests");
const responses = require("../swagger/responses");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Project Management Tool API",
      version: "1.0.0",
      description:
        "Enterprise Project Management Tool REST API Documentation",

      contact: {
        name: "API Support",
        email: "support@example.com",
      },

      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Development Server",
      },
      {
        url: "https://api.yourdomain.com",
        description: "Production Server",
      },
    ],

    tags: [
      {
        name: "Authentication",
        description: "User Authentication APIs",
      },
      {
        name: "Workspace",
        description: "Workspace Management APIs",
      },
      {
        name: "Projects",
        description: "Project Management APIs",
      },
      {
        name: "Tasks",
        description: "Task Management APIs",
      },
      {
        name: "Comments",
        description: "Comment APIs",
      },
      {
        name: "Activity Logs",
        description: "Activity Tracking APIs",
      },
      {
        name: "Dashboard",
        description: "Dashboard Analytics APIs",
      },
      {
        name: "Notifications",
        description: "Notification APIs",
      },
      {
        name: "Search",
        description: "Global Search APIs",
      },
      {
        name: "Subtasks",
        description: "Subtask APIs",
      },
      {
        name: "Labels",
        description: "Task Label APIs",
      },
      {
        name: "Time Tracking",
        description: "Time Tracking APIs",
      },
      {
        name: "Reports",
        description: "Reporting APIs",
      },
      {
        name: "Invitations",
        description: "Workspace Invitation APIs",
      },
      {
        name: "Chat",
        description: "Chat APIs",
      },
      {
        name: "Events",
        description: "Calendar & Event APIs",
      },
      {
        name: "Sprints",
        description: "Sprint Management APIs",
      },
      {
        name: "Boards",
        description: "Kanban Board APIs",
      },
      {
        name: "Wiki",
        description: "Wiki Documentation APIs",
      },
      {
        name: "Automation",
        description: "Automation Rule APIs",
      },
      {
        name: "Organizations",
        description: "Organization APIs",
      },
      {
        name: "AI Assistant",
        description: "AI-powered APIs",
      },
      {
        name: "Audit Logs",
        description: "Audit Log APIs",
      },
      {
        name: "Health",
        description: "Health Check APIs",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas,

      requestBodies: {
        RegisterRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.RegisterRequest,
            },
          },
        },

        LoginRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.LoginRequest,
            },
          },
        },

        CreateWorkspaceRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateWorkspaceRequest,
            },
          },
        },

        UpdateWorkspaceRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.UpdateWorkspaceRequest,
            },
          },
        },

        CreateProjectRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateProjectRequest,
            },
          },
        },

        UpdateProjectRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.UpdateProjectRequest,
            },
          },
        },

        CreateTaskRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateTaskRequest,
            },
          },
        },

        UpdateTaskRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.UpdateTaskRequest,
            },
          },
        },

        CreateCommentRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateCommentRequest,
            },
          },
        },

        CreateLabelRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateLabelRequest,
            },
          },
        },

        CreateSprintRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateSprintRequest,
            },
          },
        },

        CreateEventRequest: {
          required: true,
          content: {
            "application/json": {
              schema: requests.CreateEventRequest,
            },
          },
        },
      },

      responses: {
        Unauthorized: {
          description: "Authentication required.",
        },

        Forbidden: {
          description: "You don't have permission to perform this action.",
        },

        NotFound: {
          description: "Requested resource was not found.",
        },

        ValidationError: {
          description: "Validation failed.",
        },

        ServerError: {
          description: "Internal server error.",
        },

        Success: {
          description: "Request completed successfully.",
        },

        Created: {
          description: "Resource created successfully.",
        },

        NoContent: {
          description: "Operation completed successfully with no content.",
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: [
    path.resolve(__dirname, "../routes/*.js"),
  ],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;