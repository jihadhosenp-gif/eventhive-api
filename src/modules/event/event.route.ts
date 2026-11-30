
import { Router } from "express";

import {
  authenticate,
  authorizeRoles,
} from "../../middleware/auth.middleware.js";

import { validateBody } from "../../middleware/validate.middleware.js";

import {
  createEventController,
  getAllEventsController,
  getEventByIdController,
  updateEventController,
  deleteEventController,
} from "./event.controller.js";

import {
  createEventSchema,
  updateEventSchema,
} from "./event.validation.js";

const router = Router();


// Get All Events
router.get("/", getAllEventsController);

// Get Single Event
router.get("/:id", getEventByIdController);


// Create Event
router.post(
  "/",
  authenticate,
  authorizeRoles("organizer"),
  validateBody(createEventSchema),
  createEventController
);

// Update Event
router.patch(
  "/:id",
  authenticate,
  authorizeRoles("organizer"),
  validateBody(updateEventSchema),
  updateEventController
);

// Delete Event
router.delete(
  "/:id",
  authenticate,
  authorizeRoles("organizer"),
  deleteEventController
);

export default router;
