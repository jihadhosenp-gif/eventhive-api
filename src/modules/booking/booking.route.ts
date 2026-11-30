
import { Router } from "express";

import { authenticate } from "../../middleware/auth.middleware.js";
import { validateBody } from "../../middleware/validate.middleware.js";

import {
  createBookingController,
  getUserBookingsController,
  cancelBookingController,
} from "./booking.controller.js";

import { createBookingSchema } from "./booking.validation.js";

const router = Router();


router.post(
  "/",
  authenticate,
  validateBody(createBookingSchema),
  createBookingController
);


router.get(
  "/",
  authenticate,
  getUserBookingsController
);



router.patch(
  "/:id/cancel",
  authenticate,
  cancelBookingController
);

export default router;
