const asyncHandler = require("express-async-handler");

const {
  createEventService,
  getWorkspaceEventsService,
  getMyEventsService,
  getEventByIdService,
  updateEventService,
  deleteEventService,
  getUpcomingEventsService,
} = require("../services/event.service");

// ================= CREATE EVENT =================

const createEvent = asyncHandler(async (req, res) => {
  const event = await createEventService(req.body, req.user._id);

  res.status(201).json({
    success: true,
    message: "Event created successfully",
    event,
  });
});

// ================= GET WORKSPACE EVENTS =================

const getWorkspaceEvents = asyncHandler(async (req, res) => {
  const events = await getWorkspaceEventsService(req.params.workspaceId);

  res.json({
    success: true,
    count: events.length,
    events,
  });
});

// ================= GET MY EVENTS =================

const getMyEvents = asyncHandler(async (req, res) => {
  const events = await getMyEventsService(req.user._id);

  res.json({
    success: true,
    count: events.length,
    events,
  });
});

// ================= GET EVENT BY ID =================

const getEventById = asyncHandler(async (req, res) => {
  const event = await getEventByIdService(req.params.eventId);

  res.json({
    success: true,
    event,
  });
});

// ================= UPDATE EVENT =================

const updateEvent = asyncHandler(async (req, res) => {
  const event = await updateEventService(
    req.params.eventId,
    req.body,
    req.user._id
  );

  res.json({
    success: true,
    message: "Event updated successfully",
    event,
  });
});

// ================= DELETE EVENT =================

const deleteEvent = asyncHandler(async (req, res) => {
  const result = await deleteEventService(
    req.params.eventId,
    req.user._id
  );

  res.json({
    success: true,
    ...result,
  });
});

// ================= UPCOMING EVENTS =================

const getUpcomingEvents = asyncHandler(async (req, res) => {
  const days = Number(req.query.days) || 7;

  const events = await getUpcomingEventsService(
    req.user._id,
    days
  );

  res.json({
    success: true,
    count: events.length,
    events,
  });
});

module.exports = {
  createEvent,
  getWorkspaceEvents,
  getMyEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getUpcomingEvents,
};