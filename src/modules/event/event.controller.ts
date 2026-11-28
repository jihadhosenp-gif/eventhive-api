import type { Request, Response } from "express";

import { AppError } from "../../utils/AppError.js";
import { createEventService } from "./event.service.js";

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