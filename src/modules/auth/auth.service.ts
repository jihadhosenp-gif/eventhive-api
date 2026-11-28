
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { AppError } from "../../utils/AppError.js";

import {
  createUser,
  findUserByEmail,
} from "./auth.repository.js";


interface SignupData {
  name: string;
  email: string;
  password: string;
  role?: "attendee" | "organizer";
}


export const signupUser = async (userData: SignupData) => {
  const { name, email, password } = userData;

  const role = userData.role ?? "attendee";


  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }


  const hashedPassword = await bcrypt.hash(password, 10);


  const newUser = await createUser({
    name,
    email,
    password: hashedPassword,
    role,
  });

  return newUser;
};

// Login service
export const loginUser = async (
  email: string,
  password: string
) => {
  // Find user
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check JWT secret
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new AppError("JWT secret is not configured", 500);
  }

  // Generate JWT token (3600 seconds = 1 hour)
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: 3600,
    }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
