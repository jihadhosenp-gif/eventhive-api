
import { Router } from "express";

import {
  authenticate,
  authorizeRoles,
} from "../../middleware/auth.middleware.js";

import { validateBody } from "../../middleware/validate.middleware.js";

import { createEventController } from "./event.controller.js";
import { createEventSchema } from "./event.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRoles("organizer"),
  validateBody(createEventSchema),
  createEventController
);

export default router;
