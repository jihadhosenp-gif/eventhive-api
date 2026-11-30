
import {
  createEvent,
  getAllEvents,
  getEventById,
  getConfirmedTicketsSold,
  updateEvent,
  deleteEvent,
  type CreateEventData,
  type UpdateEventData,
} from "./event.repository.js";

import { AppError } from "../../utils/AppError.js";



export const createEventService = async (
  eventData: CreateEventData,
  organizerId: number
) => {
  return await createEvent(eventData, organizerId);
};



export const getAllEventsService = async (
  search?: string
) => {
  return await getAllEvents(search);
};



export const getEventByIdService = async (
  eventId: number
) => {
  return await getEventById(eventId);
};



export const updateEventService = async (
  eventId: number,
  organizerId: number,
  eventData: UpdateEventData
) => {
  // Check whether event exists
  const existingEvent = await getEventById(eventId);

  if (!existingEvent) {
    throw new AppError("Event not found", 404);
  }

  // Check event ownership
  if (existingEvent.organizer_id !== organizerId) {
    throw new AppError(
      "You do not have permission to update this event",
      403
    );
  }

  // Get confirmed tickets sold
  const confirmedTicketsSold =
    await getConfirmedTicketsSold(eventId);

  // Validate total seats
  if (
    eventData.total_seats !== undefined &&
    eventData.total_seats < confirmedTicketsSold
  ) {
    throw new AppError(
      "Total seats cannot be less than confirmed tickets sold",
      400
    );
  }

  // Update event
  const updatedEvent = await updateEvent(
    eventId,
    eventData,
    confirmedTicketsSold
  );

  return updatedEvent;
};



export const deleteEventService = async (
  eventId: number,
  organizerId: number
) => {
  // Check whether event exists
  const existingEvent = await getEventById(eventId);

  if (!existingEvent) {
    throw new AppError("Event not found", 404);
  }

  // Check event ownership
  if (existingEvent.organizer_id !== organizerId) {
    throw new AppError(
      "You do not have permission to delete this event",
      403
    );
  }

  // Check confirmed bookings
  const confirmedTicketsSold =
    await getConfirmedTicketsSold(eventId);

  if (confirmedTicketsSold > 0) {
    throw new AppError(
      "Cannot delete event with confirmed bookings",
      400
    );
  }

  // Delete event
  return await deleteEvent(eventId);
};
