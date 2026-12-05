// Responsibility: Map URL → controller : All user management routes

import { Router } from "express";
import { requirePermission } from "../middleware/checkPermission.js";
import { validateObjectId } from "../middleware/validation.js";
import { validate } from "../middleware/validate.js";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  getUserById,
  updateUserRole,
} from "../controllers/user.js";
import {
  createUserSchema,
  updateUserRoleSchema,
  updateUserSchema,
} from "../validation/auth.js";
import { checkExistingUser } from "../middleware/checkUser.js";
import { createHashPassword } from "../middleware/password.js";

const router = Router();

router.get("/", requirePermission("user:read"), getUsers);

router.get(
  "/:id",
  validateObjectId,
  requirePermission("user:read"),
  getUserById,
);

router.post(
  "/",
  validate(createUserSchema),
  requirePermission("user:create"),
  checkExistingUser,
  createHashPassword,
  createUser,
);

router.patch(
  "/:id",
  validateObjectId,
  validate(updateUserSchema),
  requirePermission("user:update"),
  createHashPassword,
  updateUser,
);

router.patch(
  "/:id/role",
  validateObjectId,
  validate(updateUserRoleSchema),
  requirePermission("user:role:update"),
  updateUserRole,
);
router.delete(
  "/:id",
  validateObjectId,
  requirePermission("user:delete"),
  deleteUser,
);

export default router;
