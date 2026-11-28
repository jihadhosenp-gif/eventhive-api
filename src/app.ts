

import express from "express";
import type { Request, Response } from "express";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome Route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EventHive API",
  });
});

// Centralized Error Middleware
app.use(errorMiddleware);

// 404 Middleware
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

export default app;
