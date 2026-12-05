// Responsibility: Display the Admin Dashboard and provide access to admin functionalities.

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext.jsx";
import { apiRequest } from "../utils/apiRequest.js";

import CreateUserForm from "../components/admin/CreateUserForm.jsx";
import EditUserForm from "../components/admin/EditUserForm.jsx";
import UsersTable from "../components/admin/UsersTable.jsx";
import API_BASE_URL from "../utils/api.js";

const AdminDashboard = () => {
  const { token, tokenSetup } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    if (!token) {
      setUsers([]);
      setError("");
      setLoading(false);
      return;
    }

    async function fetchUsers() {
      try {
        setError("");
        setLoading(true);

        const response = await apiRequest(
          `${API_BASE_URL}/users`,
          "GET",
          {},
          token,
          tokenSetup,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (caughtError) {
        setError(caughtError.message);
        console.error(caughtError);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [token, tokenSetup]);

  function handleUserCreated(newUser) {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  }

  function handleUserUpdated(updatedUser) {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user._id === updatedUser._id ? updatedUser : user,
      ),
    );
  }

  async function handleUserDeleted(user) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`,
    );

    if (!confirmed) return;

    setDeleteError("");

    try {
      const response = await apiRequest(
        `${API_BASE_URL}/users/${user._id}`,
        "DELETE",
        {},
        token,
        tokenSetup,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete user");
      }

      setUsers((prevUsers) =>
        prevUsers.filter((existingUser) => existingUser._id !== user._id),
      );

      if (editingUser?._id === user._id) {
        setEditingUser(null);
      }
    } catch (error) {
      setDeleteError(error.message);
      console.error(error);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Page Heading */}

      <div className="mb-7">
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Admin Dashboard
        </h1>

        <p className="text-sm text-text-secondary">
          Manage users, account details and permissions.
        </p>
      </div>

      {/* User Summary */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-text-secondary">Total Users</p>
          <p className="mt-2 text-3xl font-bold text-text-primary">
            {users.length}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-sm text-text-secondary">Administrators</p>
          <p className="mt-2 text-3xl font-bold text-primary">
            {users.filter((user) => user.role === "admin").length}
          </p>
        </div>
      </div>

      {/* Create User */}

      <div className="mb-6">
        <CreateUserForm onUserCreated={handleUserCreated} />
      </div>

      {/* Edit User */}

      {editingUser && (
        <div className="mb-6">
          <EditUserForm
            key={editingUser._id}
            user={editingUser}
            onCancel={() => setEditingUser(null)}
            onUpdated={handleUserUpdated}
          />
        </div>
      )}

      {/* Users List */}

      <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-text-primary">
            User Management
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            View and manage registered users.
          </p>
        </div>

        {loading && (
          <p className="py-8 text-center text-text-secondary">
            Loading users...
          </p>
        )}

        {error && (
          <p className="rounded-lg bg-danger/10 p-4 text-sm text-danger">
            {error}
          </p>
        )}

        {deleteError && (
          <p className="mb-4 rounded-lg bg-danger/10 p-4 text-sm text-danger">
            {deleteError}
          </p>
        )}

        {!loading && !error && users.length === 0 && (
          <p className="py-8 text-center text-text-secondary">
            No users found.
          </p>
        )}

        {!loading && !error && users.length > 0 && (
          <UsersTable
            users={users}
            onEdit={setEditingUser}
            onDelete={handleUserDeleted}
          />
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
