
import { pool } from "../../config/db.js";

// Event Creation Type
export interface CreateEventData {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}

// Event Update Type
export type UpdateEventData = Partial<CreateEventData>;


export const createEvent = async (
  eventData: CreateEventData,
  organizerId: number
) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
  } = eventData;

  const result = await pool.query(
    `INSERT INTO events
      (
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
        organizer_id
      )
     VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
     RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizerId,
    ]
  );

  return result.rows[0];
};



export const getAllEvents = async (search?: string) => {
  const searchTerm = search ? `%${search}%` : null;

  const result = await pool.query(
    `SELECT *
     FROM events
     WHERE (
       $1::text IS NULL
       OR title ILIKE $1
       OR description ILIKE $1
     )
     ORDER BY created_at DESC`,
    [searchTerm]
  );

  return result.rows;
};



export const getEventById = async (eventId: number) => {
  const result = await pool.query(
    `SELECT
       events.*,
       json_build_object(
         'id', users.id,
         'name', users.name,
         'email', users.email
       ) AS organizer
     FROM events
     INNER JOIN users
       ON events.organizer_id = users.id
     WHERE events.id = $1`,
    [eventId]
  );

  return result.rows[0];
};



export const getConfirmedTicketsSold = async (
  eventId: number
): Promise<number> => {
  const result = await pool.query(
    `SELECT COALESCE(SUM(tickets_booked), 0)::int AS sold
     FROM bookings
     WHERE event_id = $1
       AND status = 'confirmed'`,
    [eventId]
  );

  return result.rows[0].sold;
};


export const updateEvent = async (
  eventId: number,
  eventData: UpdateEventData,
  confirmedTicketsSold: number
) => {
  const fields: Record<string, unknown> = {
    title: eventData.title,
    description: eventData.description,
    category: eventData.category,
    date: eventData.date,
    location: eventData.location,
    total_seats: eventData.total_seats,
    price: eventData.price,
  };

  const allowedColumns: Record<string, string> = {
    title: "title",
    description: "description",
    category: "category",
    date: "date",
    location: "location",
    total_seats: "total_seats",
    price: "price",
  };

  const values: unknown[] = [];
  const setClauses: string[] = [];

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined) {
      values.push(value);

      setClauses.push(
        `${allowedColumns[key]} = $${values.length}`
      );
    }
  }

  if (eventData.total_seats !== undefined) {
    values.push(
      eventData.total_seats - confirmedTicketsSold
    );

    setClauses.push(
      `available_seats = $${values.length}`
    );
  }

  setClauses.push("updated_at = NOW()");

  values.push(eventId);

  const result = await pool.query(
    `UPDATE events
     SET ${setClauses.join(", ")}
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0];
};



export const deleteEvent = async (eventId: number) => {
  const result = await pool.query(
    `DELETE FROM events
     WHERE id = $1
     RETURNING *`,
    [eventId]
  );

  return result.rows[0];
};
