const Joi = require("joi");

// ================= CREATE ORGANIZATION =================

const createOrganizationSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  slug: Joi.string()
    .trim()
    .lowercase()
    .min(3)
    .max(50)
    .pattern(/^[a-z0-9-]+$/)
    .required()
    .messages({
      "string.pattern.base":
        "Slug can only contain lowercase letters, numbers, and hyphens.",
    }),

  description: Joi.string()
    .allow("")
    .max(1000),

  logo: Joi.string()
    .allow(""),

  website: Joi.string()
    .uri()
    .allow(""),
});

// ================= UPDATE ORGANIZATION =================

const updateOrganizationSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(100),

  slug: Joi.string()
    .trim()
    .lowercase()
    .min(3)
    .max(50)
    .pattern(/^[a-z0-9-]+$/)
    .messages({
      "string.pattern.base":
        "Slug can only contain lowercase letters, numbers, and hyphens.",
    }),

  description: Joi.string()
    .allow("")
    .max(1000),

  logo: Joi.string()
    .allow(""),

  website: Joi.string()
    .uri()
    .allow(""),
}).min(1);

// ================= ADD MEMBER =================

const addMemberSchema = Joi.object({
  userId: Joi.string().required(),

  role: Joi.string()
    .valid(
      "OWNER",
      "ADMIN",
      "MANAGER",
      "MEMBER",
      "VIEWER"
    )
    .required(),
});

// ================= UPDATE MEMBER ROLE =================

const updateMemberRoleSchema = Joi.object({
  role: Joi.string()
    .valid(
      "OWNER",
      "ADMIN",
      "MANAGER",
      "MEMBER",
      "VIEWER"
    )
    .required(),
});

// ================= TRANSFER OWNERSHIP =================

const transferOwnershipSchema = Joi.object({
  newOwnerId: Joi.string().required(),
});

// ================= ADD WORKSPACE =================

const addWorkspaceSchema = Joi.object({
  workspaceId: Joi.string().required(),
});

module.exports = {
  createOrganizationSchema,
  updateOrganizationSchema,
  addMemberSchema,
  updateMemberRoleSchema,
  transferOwnershipSchema,
  addWorkspaceSchema,
};