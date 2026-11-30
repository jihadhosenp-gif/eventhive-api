
import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";


export interface CreateBookingData {
  event_id: number;
  tickets_booked: number;
}


export const createBooking = async (
  bookingData: CreateBookingData,
  attendeeId: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock event row to prevent simultaneous overbooking
    const eventResult = await client.query(
      `SELECT
         id,
         date,
         price,
         organizer_id,
         available_seats
       FROM events
       WHERE id = $1
       FOR UPDATE`,
      [bookingData.event_id]
    );

    const event = eventResult.rows[0];

    if (!event) {
      throw new AppError("Event not found", 404);
    }

    // Organizer cannot book their own event
    if (event.organizer_id === attendeeId) {
      throw new AppError(
        "Organizers cannot book their own events",
        403
      );
    }

    // Check whether event has already passed
    if (new Date(event.date).getTime() <= Date.now()) {
      throw new AppError(
        "Cannot book tickets for an event that has already passed",
        400
      );
    }

    // Check available seats
    if (event.available_seats < bookingData.tickets_booked) {
      throw new AppError(
        "Insufficient available seats for this event",
        400
      );
    }

    // Calculate total price
    const totalPrice =
      Number(event.price) * bookingData.tickets_booked;

    // Decrease available seats
    await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = NOW()
       WHERE id = $2`,
      [bookingData.tickets_booked, bookingData.event_id]
    );

    // Create booking
    const bookingResult = await client.query(
      `INSERT INTO bookings
        (
          event_id,
          attendee_id,
          tickets_booked,
          total_price,
          status
        )
       VALUES ($1, $2, $3, $4, 'confirmed')
       RETURNING *`,
      [
        bookingData.event_id,
        attendeeId,
        bookingData.tickets_booked,
        totalPrice,
      ]
    );

    await client.query("COMMIT");

    return bookingResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};



export const getUserBookings = async (
  attendeeId: number
) => {
  const result = await pool.query(
    `SELECT
       bookings.id,
       json_build_object(
         'id', events.id,
         'title', events.title,
         'date', events.date,
         'location', events.location
       ) AS event,
       bookings.tickets_booked,
       bookings.total_price,
       bookings.status,
       bookings.created_at
     FROM bookings
     INNER JOIN events
       ON bookings.event_id = events.id
     WHERE bookings.attendee_id = $1
     ORDER BY bookings.created_at DESC`,
    [attendeeId]
  );

  return result.rows;
};



export const cancelBooking = async (
  bookingId: number,
  attendeeId: number
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Find and lock booking and its event
    const bookingResult = await client.query(
      `SELECT
         bookings.*,
         events.date AS event_date
       FROM bookings
       INNER JOIN events
         ON bookings.event_id = events.id
       WHERE bookings.id = $1
       FOR UPDATE OF bookings, events`,
      [bookingId]
    );

    const booking = bookingResult.rows[0];

    // Check booking existence
    if (!booking) {
      throw new AppError("Booking not found", 404);
    }

    // Check booking ownership
    if (booking.attendee_id !== attendeeId) {
      throw new AppError(
        "You do not have permission to cancel this booking",
        403
      );
    }

    // Check booking status
    if (booking.status === "cancelled") {
      throw new AppError(
        "Booking is already cancelled",
        409
      );
    }

    // Check whether event has already passed
    if (new Date(booking.event_date).getTime() <= Date.now()) {
      throw new AppError(
        "Cannot cancel booking after the event has started",
        400
      );
    }

    // Update booking status
    const updatedBooking = await client.query(
      `UPDATE bookings
       SET status = 'cancelled',
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [bookingId]
    );

    // Restore available seats
    await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = NOW()
       WHERE id = $2`,
      [booking.tickets_booked, booking.event_id]
    );

    await client.query("COMMIT");

    return updatedBooking.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
