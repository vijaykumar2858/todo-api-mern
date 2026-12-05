import { z } from "zod";

// Expected signup HTTP request body Schema
export const signUpSchema = z
  .object({
    name: z.string().trim().min(3),
    email: z.email(),
    password: z.string().trim().min(8).max(20),
  })
  .strict();

// strict(): Prevent the client from sending keys(Other than name, email, password) that are not allowed by the schema.

// Expected signin HTTP request body Schema
export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(20),
});

// Expected user body schema for creating a user (by admin)
export const createUserSchema = z
  .object({
    name: z.string().trim().min(3).max(100),
    email: z.email(),
    password: z.string().min(8).max(20),
    role: z.enum(["user", "moderator", "admin"]),
  })
  .strict();

// Expected user body schema for updating a user (by admin)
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
      message: "At least one field (name, email, or password) must be provided",
    },
  );
