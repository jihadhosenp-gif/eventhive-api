
import {
  createBooking,
  getUserBookings,
  cancelBooking,
  type CreateBookingData,
} from "./booking.repository.js";



export const createBookingService = async (
  bookingData: CreateBookingData,
  attendeeId: number
) => {
  return await createBooking(bookingData, attendeeId);
};



export const getUserBookingsService = async (
  attendeeId: number
) => {
  return await getUserBookings(attendeeId);
};



export const cancelBookingService = async (
  bookingId: number,
  attendeeId: number
) => {
  return await cancelBooking(bookingId, attendeeId);
};
