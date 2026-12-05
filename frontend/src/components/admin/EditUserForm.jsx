// Responsibility: Handle name, email, password and role updates

import { useContext, useState } from "react";
import { AuthContext } from "../../AuthContext.jsx";
import { apiRequest } from "../../utils/apiRequest.js";
import { updateUserSchema } from "../../validation/auth.js";
import { validate } from "../../validation/validate.js";
import API_BASE_URL from "../../utils/api.js";

const EditUserForm = ({ user, onCancel, onUpdated }) => {
  const { token, tokenSetup } = useContext(AuthContext);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(user.role);

  const [isUpdating, setIsUpdating] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  async function handleUpdate(e) {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");
    setApiError("");
    setSuccessMessage("");

    const profileData = {};

    if (name !== user.name) profileData.name = name;
    if (email !== user.email) profileData.email = email;
    if (password !== "") profileData.password = password;

    const profileChanged = Object.keys(profileData).length > 0;
    const roleChanged = role !== user.role;

    if (!profileChanged && !roleChanged) {
      setApiError("No changes detected.");
      return;
    }

    if (profileChanged) {
      const result = validate(updateUserSchema, profileData);

      if (!result.success) {
        result.error.issues.forEach((issue) => {
          if (issue.path[0] === "name") {
            setNameError(issue.message);
          } else if (issue.path[0] === "email") {
            setEmailError(issue.message);
          } else if (issue.path[0] === "password") {
            setPasswordError(issue.message);
          }
        });

        return;
      }
    }

    setIsUpdating(true);

    try {
      let updatedUser = user;

      if (profileChanged) {
        const response = await apiRequest(
          `${API_BASE_URL}/users/${user._id}`,
          "PATCH",
          profileData,
          token,
          tokenSetup,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to update user details");
        }

        updatedUser = data;
        onUpdated(updatedUser);
      }

      if (roleChanged) {
        const roleResponse = await apiRequest(
          `${API_BASE_URL}/users/${user._id}/role`,
          "PATCH",
          { role },
          token,
          tokenSetup,
        );

        const roleData = await roleResponse.json();

        if (!roleResponse.ok) {
          throw new Error(
            roleData.error || "Profile updated, but role update failed",
          );
        }

        updatedUser = roleData;
        onUpdated(updatedUser);
      }

      setSuccessMessage("User updated successfully.");
      setPassword("");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <section className="rounded-xl border border-primary/30 bg-surface p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-text-primary">Edit User</h2>

        <p className="mt-1 text-sm text-text-secondary">
          Update account information and permissions.
        </p>
      </div>

      <form
        onSubmit={handleUpdate}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div>
          <label
            htmlFor="edit-name"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Full Name
          </label>

          <input
            id="edit-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary focus:border-primary focus:outline-none"
          />

          {nameError && <p className="mt-1 text-sm text-danger">{nameError}</p>}
        </div>

        <div>
          <label
            htmlFor="edit-email"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            Email Address
          </label>

          <input
            id="edit-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary focus:border-primary focus:outline-none"
          />

          {emailError && (
            <p className="mt-1 text-sm text-danger">{emailError}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="edit-password"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            New Password
          </label>

          <input
            id="edit-password"
            type="password"
            placeholder="Leave blank to keep current password"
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
            htmlFor="edit-role"
            className="mb-2 block text-sm font-medium text-text-primary"
          >
            User Role
          </label>

          <select
            id="edit-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary focus:border-primary focus:outline-none"
          >
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={isUpdating}
            className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-hover disabled:opacity-60"
          >
            {isUpdating ? "Updating..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isUpdating}
            className="rounded-lg border border-border px-6 py-3 font-medium text-text-secondary transition hover:bg-surface-secondary disabled:opacity-60"
          >
            Cancel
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

export default EditUserForm;
