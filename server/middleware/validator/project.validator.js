const Joi = require("joi");

const createProjectSchema = Joi.object({
  workspaceId: Joi.string().required(),

  name: Joi.string().trim().min(3).max(100).required(),

  description: Joi.string().allow(""),

  color: Joi.string().allow(""),

  status: Joi.string().allow(""),

  startDate: Joi.date().optional(),

  dueDate: Joi.date().optional(),
});

const updateProjectSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100),

  description: Joi.string().allow(""),

  color: Joi.string().allow(""),

  status: Joi.string().allow(""),

  startDate: Joi.date(),

  dueDate: Joi.date(),
}).min(1);

module.exports = {
  createProjectSchema,
  updateProjectSchema,
};