// Responsibility: Map URL → controller : All auth routes

import { Router } from "express";
import { createUser, getCurrentUser, loginUser } from "../controllers/user.js";
import { authenticateToken } from "../middleware/authenticate.js";
import { checkExistingUser, checkUserExists } from "../middleware/checkUser.js";
import { generateToken } from "../middleware/generateToken.js";
import { comparePassword, createHashPassword } from "../middleware/password.js";
import { validate } from "../middleware/validate.js";
import { signInSchema, signUpSchema } from "../validation/auth.js";
const router = Router();

// Route:Post /signup
// FLOW: Request → Zod validation → check existing user → hash password → create user
router.post(
  "/signup",
  validate(signUpSchema),
  checkExistingUser,
  createHashPassword,
  createUser,
);

// Route:Post /login
// FLOW: Request → Zod validation → find user → compare password → generate JWT → send token
router.post(
  "/login",
  validate(signInSchema),
  checkUserExists,
  comparePassword,
  generateToken,
  loginUser,
);

// Route: GET /auth/me
router.get("/me", authenticateToken, getCurrentUser);

export default router;
