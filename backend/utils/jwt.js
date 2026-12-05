// Responsibility: HOW JWT is created/verified

import jwt from "jsonwebtoken";
import { AppError } from "../errors/AppError.js";

export function createToken(userId) {
  const JWT_SECRET = process.env.JWT_SECRET;

  // Create payload for JWT
  const payload = {
    userId: userId,
  };

  // Sign token
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
  return token;
}

export function verifyToken(token) {
  try {
    const result = jwt.verify(token, process.env.JWT_SECRET);
    return result;
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      throw new AppError("Token expired", 401);
    }
    throw new AppError("Invalid Token", 401);
  }
}
