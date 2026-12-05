// Responsibility: Handle user creation

import { useContext, useState } from "react";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../utils/apiRequest.js";
import { createUserSchema } from "../../validation/auth.js";
import { validate } from "../../validation/validate.js";
import API_BASE_URL from "../../utils/api.js";

const CreateUserForm = ({ onUserCreated }) => {
  const { token, tokenSetup } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const [isCreating, setIsCreating] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [roleError, setRoleError] = useState("");

  async function createUser(e) {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");
    setRoleError("");
    setApiError("");
    setSuccessMessage("");

    const result = validate(createUserSchema, {
      name,
      email,
      password,
      role,
    });

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        if (issue.path[0] === "name") {
          setNameError(issue.message);
        } else if (issue.path[0] === "email") {
          setEmailError(issue.message);
        } else if (issue.path[0] === "password") {
          setPasswordError(issue.message);
        } else if (issue.path[0] === "role") {
          setRoleError(issue.message);
        }
      });

      return;
    }

    setIsCreating(true);

    try {
      const response = await apiRequest(
        `${API_BASE_URL}/users`,
        "POST",
        { name, email, password, role },
        token,
        tokenSetup,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create user");
      }

      onUserCreated(data);

      setName("");
      setEmail("");
      setPassword("");
      setRole("user");

      setSuccessMessage("User created successfully.");
    } catch (caughtError) {
      setApiError(caughtError.message);
      console.error(caughtError);
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-text-primary">
          Create New User
        </h2>

        <p className="mt-1 text-sm text-text-secondary">
          Add a new account and assign its role.
        </p>
      </div>

      <form
        onSubmit={createUser}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div>
          <label
            htmlFor="create-name"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Full Name
          </label>

          <input
            id="create-name"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
          />

          {nameError && <p className="mt-1 text-sm text-danger">{nameError}</p>}
        </div>

        <div>
          <label
            htmlFor="create-email"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Email Address
          </label>

          <input
            id="create-email"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
          />

          {emailError && (
            <p className="mt-1 text-sm text-danger">{emailError}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="create-password"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Password
          </label>

          <input
            id="create-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
          />

          {passwordError && (
            <p className="mt-1 text-sm text-danger">{passwordError}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="create-role"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            User Role
          </label>

          <select
            id="create-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary focus:border-primary focus:outline-none"
          >
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>

          {roleError && <p className="mt-1 text-sm text-danger">{roleError}</p>}
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isCreating}
            className="w-full rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isCreating ? "Creating..." : "+ Create User"}
          </button>
        </div>

        {successMessage && (
          <p className="text-sm text-success sm:col-span-2">{successMessage}</p>
        )}

        {apiError && (
          <p className="text-sm text-danger sm:col-span-2" role="alert">
            {apiError}
          </p>
        )}
      </form>
    </section>
  );
};

export default CreateUserForm;
