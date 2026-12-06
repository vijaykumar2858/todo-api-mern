// Responsibility: Application setup

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import cors from "cors";
import express from "express";
import { connectDatabase } from "./config/database.js";
const app = express();

const clientURL = process.env.CLIENT_URL;

if (!clientURL) {
  throw new Error("CLIENT_URL is not defined");
}

app.use(
  // It allows your React frontend at http://localhost:5173 to access responses from your backend.
  cors({
    origin: clientURL,
  }),
);

const port = process.env.PORT || 3000;

import { authenticateToken } from "./middleware/authenticate.js";
import userAuthRoutes from "./routes/auth.js";
import todoRoutes from "./routes/todo.js";
import userRoutes from "./routes/user.js";

function isStrictNumber(val) {
  return Number.isInteger(val);
}

// Middleware if you want to use req.body in code
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Todo API is running",
  });
});

app.use("/todos", authenticateToken, todoRoutes);
app.use("/users", authenticateToken, userRoutes);
app.use("/auth", userAuthRoutes);

// Error handling middleware
// JavaScript throws → Express catches/forwards → your middleware handles
app.use((err, req, res, next) => {
  console.log(err.statusCode, err.message);

  // Handle MongoDB duplicate-key errors
  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyValue || {})[0];

    const message =
      duplicateField === "email"
        ? "Email already exists"
        : "A record with this value already exists";

    return res.status(409).json({ error: message });
  }

  // Handle application errors
  if (
    isStrictNumber(err.statusCode) &&
    400 <= err.statusCode &&
    err.statusCode <= 599
  ) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Handle unexpected errors
  return res.status(500).json({ error: "Internal Server Error" });
});

await connectDatabase();

// Start the server
app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
