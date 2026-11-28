import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),

  description: z.string().trim().min(1, "Description is required"),

  category: z.string().trim().min(1, "Category is required"),

  date: z.string().datetime({ offset: true }),

  location: z.string().trim().min(1, "Location is required"),

  total_seats: z.number().int().positive(),

  price: z.number().finite().nonnegative(),
});