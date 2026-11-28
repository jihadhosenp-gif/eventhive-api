
import type { Request, Response } from "express";

import {
  signupUser,
  loginUser,
} from "./auth.service.js";


export const signupController = async (
  req: Request,
  res: Response
) => {
  const { name, email, password, role } = req.body;

  const user = await signupUser({
    name,
    email,
    password,
    role,
  });

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: user,
  });
};

export const loginController = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  const result = await loginUser(email, password);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};
