
import type { Request, Response } from "express";
import { AppError } from "../../utils/AppError.js";

import {
  createBookingService,
  getUserBookingsService,
  cancelBookingService,
} from "./booking.service.js";



export const createBookingController = async (
  req: Request,
  res: Response
) => {
  const attendeeId = req.user?.id;

  if (!attendeeId) {
    throw new AppError("Unauthorized", 401);
  }

  const booking = await createBookingService(
    req.body,
    attendeeId
  );

  return res.status(201).json({
    success: true,
    message: "Tickets booked successfully",
    data: booking,
  });
};



export const getUserBookingsController = async (
  req: Request,
  res: Response
) => {
  const attendeeId = req.user?.id;

  if (!attendeeId) {
    throw new AppError("Unauthorized", 401);
  }

  const bookings = await getUserBookingsService(attendeeId);

  return res.status(200).json({
    success: true,
    message: "Bookings retrieved successfully",
    data: bookings,
  });
};



export const cancelBookingController = async (
  req: Request,
  res: Response
) => {
  const bookingId = Number(req.params.id);
  const attendeeId = req.user?.id;

  if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {
    throw new AppError("Invalid booking ID", 400);
  }

  if (!attendeeId) {
    throw new AppError("Unauthorized", 401);
  }

  const booking = await cancelBookingService(
    bookingId,
    attendeeId
  );

  return res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: booking,
  });
};
