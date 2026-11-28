import {
  createEvent,
  type CreateEventData,
} from "./event.repository.js";

export const createEventService = async (
  eventData: CreateEventData,
  organizerId: number
) => {
  const newEvent = await createEvent(eventData, organizerId);

  return newEvent;
};