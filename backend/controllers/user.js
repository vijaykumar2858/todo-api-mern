import {
  deleteUserById,
  fetchUsers,
  findUserById,
  saveUser,
  updateUserById,
  updateUserRoleById,
} from "../services/user.js";

export async function loginUser(req, res) {
  res.status(200).json({
    message: "Login successful",
    token: req.token,
  });
}

// User management by Admin
export async function getUsers(req, res) {
  const users = await fetchUsers();
  res.status(200).json(users);
}

// Fetches a specific user using the ID provided in the URL.
export async function getUserById(req, res) {
  const user = await findUserById(req.params.id);
  res.status(200).json(user);
}

// persists user and sends HTTP response
export async function createUser(req, res) {
  const createdUser = await saveUser(req.body);
  res.status(201).json(createdUser);
}

export async function updateUser(req, res) {
  const updatedUser = await updateUserById(req.params.id, req.body);
  res.status(200).json(updatedUser);
}

export async function updateUserRole(req, res) {
  const updatedRole = await updateUserRoleById(req.params.id, req.body);
  res.status(200).json(updatedRole);
}

export async function deleteUser(req, res) {
  await deleteUserById(req.params.id);
  res.status(200).json({ message: "User deleted" });
}

// Fetches the currently authenticated user using the ID extracted from the JWT.
export async function getCurrentUser(req, res) {
  const user = await findUserById(req.user.userId);

  res.status(200).json(user);
}


