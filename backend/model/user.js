// Responsibility:
// 1. User schema + Mongoose model

import mongoose from "mongoose";

// Schema(Document) Design/Structure
const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role: {
    type: String,
    required: true,
    default: "user",
    enum: ["user", "moderator", "admin"],
  },
});

// select: false:- Exclude the password field from query results by default.
// Queries such as: userModel.find(), userModel.findById(id), userModel.findOne({ email })
// select: false-> only affects read queries (like find, findOne, findById)             not create()/ update() queries

// Model(Collection) Creation Using Schema
export const userModel = mongoose.model("users", userSchema);
