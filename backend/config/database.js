// Responsibility:
// 1. MongoDB/Mongoose connection configuration.
// 2. Establish the connection between your Node.js application and MongoDB using Mongoose.

// mongodb://     → MongoDB connection protocol
// 127.0.0.1      → localhost - MongoDB is running on your computer
// 27017          → MongoDB server port
// TodoDB         → database you want to use

import mongoose from "mongoose";

export async function connectDatabase() {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined");
    }

    await mongoose.connect(mongoURI);

    console.log("Connection successful");
  } catch (error) {
    console.error("Connection failed:", error.message);
    throw error;
  }
}
