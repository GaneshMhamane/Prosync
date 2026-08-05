const Joi = require("joi");

const aiRequestSchema = Joi.object({
  workspaceId: Joi.string().required(),

  projectId: Joi.string().allow("", null),

  taskId: Joi.string().allow("", null),

  prompt: Joi.string()
    .trim()
    .min(5)
    .max(5000)
    .required(),
});

module.exports = {
  aiRequestSchema,
};