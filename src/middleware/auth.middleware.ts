
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

import { AppError } from "../utils/AppError.js";

type UserRole = "attendee" | "organizer";


export const authenticate: RequestHandler = (req, res, next) => {
  const authorization = req.headers.authorization;


  if (!authorization) {
    return next(
      new AppError("Authorization token is required", 401)
    );
  }

 
  let token = authorization;

  if (/^Bearer\s+/i.test(authorization)) {
    token = authorization.replace(/^Bearer\s+/i, "").trim();
  }

  // Reject empty or malformed token
  if (!token || /\s/.test(token)) {
    return next(
      new AppError("Invalid or expired token", 401)
    );
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return next(
      new AppError("JWT secret is not configured", 500)
    );
  }

  try {
    // Verify JWT token
    const decoded = jwt.verify(token, jwtSecret);


    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !Number.isSafeInteger(decoded.id) ||
      decoded.id <= 0 ||
      (decoded.role !== "attendee" &&
        decoded.role !== "organizer")
    ) {
      return next(
        new AppError("Invalid or expired token", 401)
      );
    }

   
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch {
    return next(
      new AppError("Invalid or expired token", 401)
    );
  }
};


export const authorizeRoles = (
  ...allowedRoles: UserRole[]
): RequestHandler => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new AppError("Unauthorized", 401)
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", 403)
      );
    }

    next();
  };
};
