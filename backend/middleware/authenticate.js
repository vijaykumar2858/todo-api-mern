import { AppError } from "../errors/AppError.js";
import { verifyToken } from "../utils/jwt.js";

export function authenticateToken(req, res, next) {
  // Extracting authorization obj from req.header
  const authHeader = req.headers.authorization;
  if (authHeader === undefined) {
    throw new AppError("Authorization header is required", 401);
  }

  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
    throw new AppError("Invalid Authorization header format", 401);
  }

  // Extracting token from authorization header
  const token = parts[1];


  //Checking if the token is null
  if (!token) {
    throw new AppError("Authorization failed. No access token.", 401);
  }

  const user = verifyToken(token);
  req.user = user;
  next();
}
