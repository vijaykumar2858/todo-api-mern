import { z } from "zod";

// Expected signup HTTP request body Schema
export const signUpSchema = z
  .object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8).max(20),
  })
  .strict();

// strict(): Prevent the client from sending keys(Other than name, email, password) that are not allowed by the schema.

// Expected signin HTTP request body Schema
export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(20),
});

// Expected Todo body schema for creating todo (POST)
export const createTodoBodySchema = z
  .object({
    task: z.string().trim().min(1).max(100),
    completed: z.boolean().default(false),
  })
  .strict();

// Expected Todo body schema for updating todo (PATCH)
export const updateTodoBodySchema = z
  .object({
    task: z.string().trim().min(1).max(100).optional(),
    completed: z.boolean().optional(),
  })
  .strict()
  .refine((data) => data.task !== undefined || data.completed !== undefined, {
    message: "At least one field (task or completed) must be provided",
  });

// .refine() ensures that the request body cannot be empty; at least one field must be provided for the update.

// Expected User body schema for creating user (by admin,moderator)
export const createUserSchema = z
  .object({
    name: z.string().trim().min(1).max(100),
    email: z.email(),
    password: z.string().min(8).max(20),
    role: z.enum(["user", "moderator", "admin"]),
  })
  .strict();

// Expected User body schema for updating user detials (by admin,moderator)
export const updateUserSchema = z
  .object({
    name: z.string().trim().min(1).max(100).optional(),
    email: z.email().optional(),
    password: z.string().min(8).max(20).optional(),
  })
  .strict()
  .refine(
    (data) =>
      data.name !== undefined ||
      data.email !== undefined ||
      data.password !== undefined,
    {
      message:
        "At least one field (name, email, or password) must be provided",
    },
  );

// Expected User body schema for updating user role (by admin,moderator)
export const updateUserRoleSchema = z
  .object({
    role: z.enum(["user", "moderator", "admin"]),
  })
  .strict();
