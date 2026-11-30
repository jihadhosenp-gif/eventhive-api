
import type { Request, Response } from "express";
import { AppError } from "../../utils/AppError.js";

import {
  createEventService,
  getAllEventsService,
  getEventByIdService,
  updateEventService,
  deleteEventService,
} from "./event.service.js";



export const createEventController = async (
  req: Request,
  res: Response
) => {
  const organizerId = req.user?.id;

  if (!organizerId) {
    throw new AppError("Unauthorized", 401);
  }

  const event = await createEventService(
    req.body,
    organizerId
  );

  return res.status(201).json({
    success: true,
    message: "Event created successfully",
    data: event,
  });
};



export const getAllEventsController = async (
  req: Request,
  res: Response
) => {
  const search =
    typeof req.query.search === "string"
      ? req.query.search
      : undefined;

  const events = await getAllEventsService(search);

  return res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: events,
  });
};



export const getEventByIdController = async (
  req: Request,
  res: Response
) => {
  const eventId = Number(req.params.id);

  if (!Number.isSafeInteger(eventId) || eventId <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const event = await getEventByIdService(eventId);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  return res.status(200).json({
    success: true,
    message: "Event retrieved successfully",
    data: event,
  });
};


export const updateEventController = async (
  req: Request,
  res: Response
) => {
  const eventId = Number(req.params.id);
  const organizerId = req.user?.id;

  if (!Number.isSafeInteger(eventId) || eventId <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  if (!organizerId) {
    throw new AppError("Unauthorized", 401);
  }

  const updatedEvent = await updateEventService(
    eventId,
    organizerId,
    req.body
  );

  return res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: updatedEvent,
  });
};



export const deleteEventController = async (
  req: Request,
  res: Response
) => {
  const eventId = Number(req.params.id);
  const organizerId = req.user?.id;

  if (!Number.isSafeInteger(eventId) || eventId <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  if (!organizerId) {
    throw new AppError("Unauthorized", 401);
  }

  await deleteEventService(eventId, organizerId);

  return res.status(200).json({
    success: true,
    message: "Event deleted successfully",
    data: null,
  });
};
