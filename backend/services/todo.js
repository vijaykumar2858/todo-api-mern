// Responsibility: Todo operations/business logic

import mongoose from "mongoose";
import { todoModel } from "../model/todo.js";
import { AppError } from "../errors/AppError.js";

function stringToObjectId(userId) {
  // Convert the authenticated ID to an ObjectId: MongoDB userId is an ObjectId
  const authenticatedUserId = new mongoose.Types.ObjectId(userId);
  return authenticatedUserId;
}

export async function fetchTodos(
  searchValue,
  limitValue,
  authenticateduserId,
  permission,
) {
  const authenticatedUserId = stringToObjectId(authenticateduserId);
  let filter ={};
  if (permission === "todo:read:own") {
    filter = { userId: authenticatedUserId };
  } else if (permission === "todo:read:any") {
    filter = {};
  }

  if (searchValue) {
    filter.task = { $regex: searchValue, $options: "i" };
  }

  let query = todoModel.find(filter);

  if (limitValue) {
    query = query.limit(parseInt(limitValue));
  }

  const result = await query;
  return result;
}

export async function findTodoById(id, authenticateduserId, permission) {
  const authenticatedUserId = stringToObjectId(authenticateduserId);
  const todo = await todoModel.findById(id);

  if (!todo) {
    throw new AppError("Todo not found", 404);
  }

  if (permission === "todo:read:own") {
    if (!todo.userId.equals(authenticatedUserId)) {
      throw new AppError("Todo not found", 404);
    }
  }

  return todo;
}

export async function createNewTodo(todoData) {
  // Main operation - New Todo created
  const newTodo = await todoModel.create(todoData);
  return newTodo;
}

export async function updateTodoById(
  todoData,
  id,
  authenticateduserId,
  permission,
) {
  const authenticatedUserId = stringToObjectId(authenticateduserId);
  const todo = await todoModel.findById(id);

  if (!todo) {
    throw new AppError("Todo not found", 404);
  }

  if (permission === "todo:update:own") {
    if (!todo.userId.equals(authenticatedUserId)) {
      throw new AppError("Todo not found", 404);
    }
  }

  // Main operation - Updated Todo added
  const updatedTodo = await todoModel.findByIdAndUpdate(id, todoData, {
    returnDocument: "after",
    runValidators: true,
  });

  // returnDocument: 'after' = returns the updated document instead of the original one.
  // { new: true } = same as returnDocument: 'after' but now it is depricated.
  // { runValidators: true } = apply Mongoose schema validation when updating only on the fields involved in the update. Here it only valiadate task rules.

  if (!updatedTodo) {
    throw new AppError("Todo not found", 404);
  }
  return updatedTodo;
}

export async function deleteTodoById(id, authenticateduserId, permission) {
  const authenticatedUserId = stringToObjectId(authenticateduserId);
  const todo = await todoModel.findById(id);

  if (!todo) {
    throw new AppError("Todo not found", 404);
  }

  if (permission === "todo:delete:own") {
    if (!todo.userId.equals(authenticatedUserId)) {
      throw new AppError("Todo not found", 404);
    }
  }

  // Main operation - Todo deleted
  const deletedTodo = await todoModel.findByIdAndDelete(id);
  if (!deletedTodo) {
    throw new AppError("Todo not found", 404);
  }
}
