const Joi = require("joi");

const createTaskSchema = Joi.object({
  projectId: Joi.string().required(),

  title: Joi.string().trim().min(3).max(200).required(),

  description: Joi.string().allow(""),

  assignee: Joi.string().allow(null, ""),

  priority: Joi.string().valid(
    "LOW",
    "MEDIUM",
    "HIGH",
    "URGENT"
  ),

  status: Joi.string().allow(""),

  dueDate: Joi.date().optional(),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(200),

  description: Joi.string().allow(""),

  assignee: Joi.string().allow(null, ""),

  priority: Joi.string().valid(
    "LOW",
    "MEDIUM",
    "HIGH",
    "URGENT"
  ),

  status: Joi.string(),

  dueDate: Joi.date(),
}).min(1);

module.exports = {
  createTaskSchema,
  updateTaskSchema,
};