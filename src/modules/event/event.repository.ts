import { pool } from "../../config/db.js";

export interface CreateEventData {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}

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