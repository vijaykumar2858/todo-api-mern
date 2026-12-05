import { AppError } from "../errors/AppError.js";
import { findUserByEmail, findUserByEmailWithPassword } from "../services/user.js";

// checks whether account already exists
export async function checkExistingUser(req, res, next) {
  const existingUser = await findUserByEmail(req.body.email);
  if (existingUser !== null) {
    throw new AppError("Email already exists", 409);
  }

  next();
}

export async function checkUserExists(req, res, next) {
  const existingUser = await findUserByEmailWithPassword(req.body.email);
  if (existingUser === null) {
    throw new AppError("Invalid credentials", 401);
  }
  req.user = existingUser;

  next();
}
