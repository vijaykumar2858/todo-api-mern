// Responsibility: Display users and provide Edit/Delete actions

const UsersTable = ({ users, onEdit, onDelete }) => {
  const roleBadge = (role) => (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        role === "admin"
          ? "bg-primary/10 text-primary"
          : role === "moderator"
            ? "bg-warning/10 text-warning"
            : "bg-surface-secondary text-text-secondary"
      }`}
    >
      {role}
    </span>
  );

  const actionButtons = (user) => (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={() => onEdit(user)}
        className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-text-secondary transition hover:bg-surface-secondary"
      >
        Edit
      </button>

      <button
        type="button"
        onClick={() => onDelete(user)}
        className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-danger transition hover:bg-danger/10"
      >
        Delete
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile layout */}
      <div className="space-y-3 md:hidden">
        {users.map((user) => (
          <div
            key={user._id}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <div className="mb-3">
              <p className="wrap-break-word font-semibold text-text-primary">
                {user.name}
              </p>

              <p className="mt-1 break-all text-sm text-text-secondary">
                {user.email}
              </p>
            </div>

            <div className="mb-4">{roleBadge(user.role)}</div>

            <div className="flex justify-end border-t border-border pt-3">
              {actionButtons(user)}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop and tablet layout */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-150 text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-secondary">
              <th className="px-4 py-3 font-semibold text-text-secondary">
                Name
              </th>

              <th className="px-4 py-3 font-semibold text-text-secondary">
                Email
              </th>

              <th className="px-4 py-3 font-semibold text-text-secondary">
                Role
              </th>

              <th className="px-4 py-3 text-right font-semibold text-text-secondary">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b border-border last:border-0 transition hover:bg-surface-secondary/60"
              >
                <td className="px-4 py-4 font-medium text-text-primary">
                  {user.name}
                </td>

                <td className="px-4 py-4 text-text-secondary">{user.email}</td>

                <td className="px-4 py-4">{roleBadge(user.role)}</td>

                <td className="px-4 py-4">
                  <div className="flex justify-end">{actionButtons(user)}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default UsersTable;
