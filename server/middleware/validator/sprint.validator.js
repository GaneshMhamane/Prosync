const Joi = require("joi");

const createSprintSchema = Joi.object({
  projectId: Joi.string().required(),

  name: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required(),

  goal: Joi.string()
    .allow("")
    .max(1000),

  startDate: Joi.date().required(),

  endDate: Joi.date()
    .greater(Joi.ref("startDate"))
    .required(),
});

const updateSprintSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(100),

  goal: Joi.string()
    .allow("")
    .max(1000),

  startDate: Joi.date(),

  endDate: Joi.date(),
}).min(1);

const addTaskToSprintSchema = Joi.object({
  taskId: Joi.string().required(),
});

module.exports = {
  createSprintSchema,
  updateSprintSchema,
  addTaskToSprintSchema,
};