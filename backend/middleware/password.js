import { AppError } from "../errors/AppError.js";
import { passwordComparing, passwordHashing } from "../utils/password.js";

// converts plaintext password into bcrypt hash
export async function createHashPassword(req, res, next) {
  if (req.body.password) {
    const hash = await passwordHashing(req.body.password);
    req.body.password = hash;
  }
  next();
}

// compare input password and stored hash password
export async function comparePassword(req, res, next) {
  const hashedPassword = req.user.password;
  const inputPassword = req.body.password;

  const isPasswordCorrect = await passwordComparing(
    inputPassword,
    hashedPassword,
  );
  if (!isPasswordCorrect) {
    throw new AppError("Invalid credentials", 401);
  }

  next();
}
