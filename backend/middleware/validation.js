import mongoose from "mongoose";
import { AppError } from "../errors/AppError.js";

export function validateObjectId(req, res, next) {
  // ID Validation
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError("ID is invalid", 400);
  }

  next();
}
