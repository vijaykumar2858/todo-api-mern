import mongoose from "mongoose";
import { userModel } from "../model/user.js";
import { AppError } from "../errors/AppError.js";

function stringToObjectId(userId) {
  // Convert the authenticated ID to an ObjectId: MongoDB userId is an ObjectId
  const userObjectId = new mongoose.Types.ObjectId(userId);
  return userObjectId;
}

// Specifically needed when password comparison is required
export async function findUserByEmailWithPassword(email) {
  return userModel.findOne({ email }).select("+password");
}

// Normal/safe lookup
export async function findUserByEmail(email) {
  return userModel.findOne({ email: email });
}

//  User Management by Admin
export async function findUserById(userId) {
  const userObjectId = stringToObjectId(userId);
  const result = await userModel.findById(userObjectId);
  if (!result) {
    throw new AppError("User not found", 404);
  }
  return result;
}

export async function saveUser(userData) {
  const user = await userModel.create(userData);
  const result = user.toObject();
  delete result.password; // Excluding password
  return result;
}

export async function fetchUsers() {
  const result = await userModel.find();
  return result;
}

export async function updateUserById(userId, userData) {
  const userObjectId = stringToObjectId(userId);
  const user = await userModel.findById(userObjectId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const updatedUser = await userModel.findByIdAndUpdate(
    userObjectId,
    userData,
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }
  return updatedUser;
}

export async function updateUserRoleById(userId, userData) {
  const userObjectId = stringToObjectId(userId);
  const user = await userModel.findById(userObjectId);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  const updatedUser = await userModel.findByIdAndUpdate(
    userObjectId,
    userData,
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }
  return updatedUser;
}

export async function deleteUserById(userId) {
  const userObjectId = stringToObjectId(userId);

  const deletedUser = await userModel.findByIdAndDelete(userObjectId);
  if (!deletedUser) {
    throw new AppError("User not found", 404);
  }
}
