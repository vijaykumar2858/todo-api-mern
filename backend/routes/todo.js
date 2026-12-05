// Responsibility: Map URL → controller : All Todos routes

import { Router } from "express";
import { validateObjectId } from "../middleware/validation.js";
import { validate } from "../middleware/validate.js";
import { requirePermission } from "../middleware/checkPermission.js";
import {
  createTodoBodySchema,
  updateTodoBodySchema,
} from "../validation/auth.js";
import {
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  updateTodo,
} from "../controllers/todo.js";

const router = Router();

// Route:Get /todos
router.get("/", requirePermission("todo:read:own", "todo:read:any"), getTodos);

// Route:Get /todos/:id
router.get(
  "/:id",
  validateObjectId,
  requirePermission("todo:read:own", "todo:read:any"),
  getTodoById,
);

// Route:Post /
router.post(
  "/",
  validate(createTodoBodySchema),
  requirePermission("todo:create"),
  createTodo,
);

// Route:Put /todos/:id
router.patch(
  "/:id",
  validateObjectId,
  validate(updateTodoBodySchema),
  requirePermission("todo:update:own", "todo:update:any"),
  updateTodo,
);

// Route:Delete /todos/:id
router.delete(
  "/:id",
  validateObjectId,
  requirePermission("todo:delete:own", "todo:delete:any"),
  deleteTodo,
);

export default router;
