// Responsibility:
// 1. Todo schema + Mongoose model

import mongoose from "mongoose";

// Schema(Document) Design/Structure
const todoSchema = mongoose.Schema({
  task: { type: String, required: true },
  completed: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

// Model(Collection) Creation Using Schema
export const todoModel = mongoose.model("todos", todoSchema);
