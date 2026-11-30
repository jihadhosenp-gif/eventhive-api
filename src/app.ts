
import express from "express";
import type { Request, Response } from "express";

import { errorMiddleware } from "./middleware/error.middleware.js";

import authRoutes from "./modules/auth/auth.route.js";
import eventRoutes from "./modules/event/event.route.js";
import bookingRoutes from "./modules/booking/booking.route.js";

const app = express();

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Temporary Request Debugging
app.use((req: Request, res: Response, next) => {
  console.log("Incoming Request:", req.method, req.originalUrl);
  next();
});

// Welcome Route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EventHive API",
  });
});

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

// Event Routes
app.use("/api/v1/events", eventRoutes);

// Booking Routes
app.use("/api/v1/bookings", bookingRoutes);

// 404 Middleware
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

// Centralized Error Middleware
app.use(errorMiddleware);

export default app;
