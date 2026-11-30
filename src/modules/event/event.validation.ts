
import { z } from "zod";

// Create Event Validation
export const createEventSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),

  description: z.string().trim().min(1, "Description is required"),

  category: z.string().trim().min(1, "Category is required"),

  date: z.string().datetime({ offset: true }),

  location: z.string().trim().min(1, "Location is required"),

  total_seats: z.number().int().positive(),

  price: z.number().finite().nonnegative(),
});

// Update Event Validation
export const updateEventSchema = createEventSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    }
  );
