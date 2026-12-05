import { createToken } from "../utils/jwt.js";

export function generateToken(req, res, next) {
  const token = createToken(req.user._id);
  req.token = token;
  next();
}
