const Joi = require("joi");

const createWorkspaceSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  description: Joi.string()
    .allow("")
    .max(1000),

  color: Joi.string().allow(""),

  icon: Joi.string().allow(""),
});

const updateWorkspaceSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(100),

  description: Joi.string()
    .allow("")
    .max(1000),

  color: Joi.string().allow(""),

  icon: Joi.string().allow(""),
}).min(1);

module.exports = {
  createWorkspaceSchema,
  updateWorkspaceSchema,
};