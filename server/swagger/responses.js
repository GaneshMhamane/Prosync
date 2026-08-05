const responses = {
  Success: {
    description: "Request completed successfully.",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/SuccessResponse",
        },
      },
    },
  },

  Created: {
    description: "Resource created successfully.",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/SuccessResponse",
        },
      },
    },
  },

  BadRequest: {
    description: "Bad Request",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },

  Unauthorized: {
    description: "Authentication required.",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },

  Forbidden: {
    description: "Access denied.",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },

  NotFound: {
    description: "Resource not found.",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },

  ValidationError: {
    description: "Validation Error",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ValidationError",
        },
      },
    },
  },

  Conflict: {
    description: "Conflict",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },

  ServerError: {
    description: "Internal Server Error",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse",
        },
      },
    },
  },
};

module.exports = responses;