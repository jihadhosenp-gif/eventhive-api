
import express from "express";
import type { Request, Response } from "express";

import { errorMiddleware } from "./middleware/error.middleware.js";
import authRoutes from "./modules/auth/auth.route.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome Route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EventHive API",
  });
});


app.use("/api/v1/auth", authRoutes);


app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});


app.use(errorMiddleware);

export default app;
