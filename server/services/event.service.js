const Event = require("../models/Event");
const Workspace = require("../models/Workspace");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");

// ================= CREATE EVENT =================

const createEventService = async (data, organizer) => {
  const {
    title,
    description,
    workspace,
    participants,
    eventType,
    startTime,
    endTime,
    location,
    meetingLink,
    allDay,
    task,
    color,
    reminderMinutes,
  } = data;

  const workspaceExists = await Workspace.findById(workspace);

  if (!workspaceExists) {
    throw new ApiError(404, "Workspace not found");
  }

  if (task) {
    const taskExists = await Task.findById(task);

    if (!taskExists) {
      throw new ApiError(404, "Task not found");
    }
  }

  const event = await Event.create({
    title,
    description,
    workspace,
    organizer,
    participants,
    eventType,
    startTime,
    endTime,
    location,
    meetingLink,
    allDay,
    task,
    color,
    reminderMinutes,
  });

  return Event.findById(event._id)
    .populate("organizer", "firstName lastName email")
    .populate("participants", "firstName lastName email")
    .populate("task", "title");
};

// ================= GET WORKSPACE EVENTS =================

const getWorkspaceEventsService = async (workspaceId) => {
  return Event.find({
    workspace: workspaceId,
  })
    .populate("organizer", "firstName lastName")
    .populate("participants", "firstName lastName")
    .populate("task", "title")
    .sort({ startTime: 1 });
};

// ================= GET MY EVENTS =================

const getMyEventsService = async (userId) => {
  return Event.find({
    $or: [
      { organizer: userId },
      { participants: userId },
    ],
  })
    .populate("workspace", "name")
    .populate("participants", "firstName lastName")
    .sort({ startTime: 1 });
};

// ================= GET EVENT BY ID =================

const getEventByIdService = async (eventId) => {
  const event = await Event.findById(eventId)
    .populate("organizer", "firstName lastName email")
    .populate("participants", "firstName lastName email")
    .populate("workspace", "name")
    .populate("task", "title");

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  return event;
};

// ================= UPDATE EVENT =================

const updateEventService = async (
  eventId,
  data,
  userId
) => {
  const event = await Event.findById(eventId);

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only organizer can update event"
    );
  }

  Object.assign(event, data);

  await event.save();

  return Event.findById(event._id)
    .populate("organizer", "firstName lastName")
    .populate("participants", "firstName lastName")
    .populate("task", "title");
};

// ================= DELETE EVENT =================

const deleteEventService = async (
  eventId,
  userId
) => {
  const event = await Event.findById(eventId);

  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "Only organizer can delete event"
    );
  }

  await event.deleteOne();

  return {
    message: "Event deleted successfully",
  };
};

// ================= UPCOMING EVENTS =================

const getUpcomingEventsService = async (
  userId,
  days = 7
) => {
  const now = new Date();

  const future = new Date();
  future.setDate(now.getDate() + days);

  return Event.find({
    startTime: {
      $gte: now,
      $lte: future,
    },
    $or: [
      { organizer: userId },
      { participants: userId },
    ],
  }).sort({ startTime: 1 });
};

module.exports = {
  createEventService,
  getWorkspaceEventsService,
  getMyEventsService,
  getEventByIdService,
  updateEventService,
  deleteEventService,
  getUpcomingEventsService,
};