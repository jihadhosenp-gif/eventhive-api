
import { Router } from "express";

import {
  signupController,
  loginController,
} from "./auth.controller.js";

import {
  signupSchema,
  loginSchema,
} from "./auth.validation.js";

import { validateBody } from "../../middleware/validate.middleware.js";

const router = Router();

// Signup with validation
router.post(
  "/signup",
  validateBody(signupSchema),
  signupController
);

// Login with validation
router.post(
  "/login",
  validateBody(loginSchema),
  loginController
);

export default router;
