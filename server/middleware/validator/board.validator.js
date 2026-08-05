const Joi = require("joi");

const createBoardSchema = Joi.object({
  projectId: Joi.string().required(),

  name: Joi.string().trim().min(3).max(100).required(),

  description: Joi.string().allow("").optional(),
});

const updateBoardSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100),

  description: Joi.string().allow(""),
}).min(1);

const moveTaskSchema = Joi.object({
  destinationColumn: Joi.string().required(),

  position: Joi.number().integer().min(0).default(0),
});

const bulkMoveTasksSchema = Joi.object({
  taskIds: Joi.array()
    .items(Joi.string())
    .min(1)
    .required(),

  destinationColumn: Joi.string().required(),
});

module.exports = {
  createBoardSchema,
  updateBoardSchema,
  moveTaskSchema,
  bulkMoveTasksSchema,
};