// Responsibility: HTTP/request/response handling

import { AppError } from "../errors/AppError.js";
import {
  fetchTodos,
  findTodoById,
  createNewTodo,
  updateTodoById,
  deleteTodoById,
} from "../services/todo.js";

function isIntegerOnly(value) {
  return Number.isInteger(Number(value));
}

export async function getTodos(req, res) {
  const searchValue = req.query.search;
  const limitValue = req.query.limit;

  if (limitValue === "") {
    throw new AppError("limit cannot be empty", 400);
  }

  if (limitValue) {
    // limit Validation
    if (!isIntegerOnly(limitValue)) {
      throw new AppError("Limit must be a number", 400);
    }
    const limit = parseInt(limitValue);
    if (limit <= 0) {
      throw new AppError("Limit must be greater than zero", 400);
    }
  }

  const resultArray = await fetchTodos(
    searchValue,
    limitValue,
    req.user.userId,
    req.user.permission,
  );
  res.status(200).json(resultArray);
}

export async function getTodoById(req, res) {
  const todo = await findTodoById(
    req.params.id,
    req.user.userId,
    req.user.permission,
  );
  res.status(200).json(todo);
}

export async function createTodo(req, res) {
  // Add the authenticated user's ID from the verified JWT (req.user.userId) to the Todo data.
  const todoData = { ...req.body, userId: req.user.userId };
  const createdTodo = await createNewTodo(todoData);
  res.status(201).json(createdTodo);
}

export async function updateTodo(req, res) {
  const updatedTodo = await updateTodoById(
    req.body,
    req.params.id,
    req.user.userId,
    req.user.permission,
  );
  res.status(200).json(updatedTodo);
}

export async function deleteTodo(req, res) {
  await deleteTodoById(req.params.id, req.user.userId,req.user.permission);
  res.status(200).json({ message: "Todo deleted" });
}
