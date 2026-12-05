// Responsibility: Displaying Todo tasks and their actions.

export function TaskList({
  tasks,
  onDeleteTask,
  onEditTask,
  deletingTodoId,
  onToggleTask,
  searchParam,
}) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface px-5 py-12 text-center">
        <div className="mb-3 text-4xl">✓</div>

        <h3 className="font-semibold text-text-primary">
          {searchParam?.trim() ? "No matching tasks found" : "No tasks yet"}
        </h3>

        <p className="mt-2 text-sm text-text-secondary">
          {searchParam?.trim()
            ? "Try searching with a different keyword."
            : "Create your first task to get started."}
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((todo) => (
        <li
          key={todo._id}
          className={`flex flex-col gap-3 rounded-xl border border-border p-4 transition sm:flex-row sm:items-center sm:justify-between ${
            todo.completed
              ? "bg-success/5"
              : "bg-surface hover:border-primary/40"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <input
              type="checkbox"
              name="completed"
              checked={todo.completed}
              onChange={() => onToggleTask(todo)}
              aria-label={`Mark ${todo.task} as ${
                todo.completed ? "incomplete" : "complete"
              }`}
              className="h-5 w-5 shrink-0 cursor-pointer accent-primary"
            />

            <span
              className={`break-words text-sm font-medium ${
                todo.completed
                  ? "text-text-secondary line-through"
                  : "text-text-primary"
              }`}
            >
              {todo.task}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
            <span
              className={`mr-auto rounded-full px-3 py-1 text-xs font-medium sm:mr-2 ${
                todo.completed
                  ? "bg-success/10 text-success"
                  : "bg-primary-light text-primary"
              }`}
            >
              {todo.completed ? "Completed" : "Pending"}
            </span>

            <button
              type="button"
              onClick={() => onEditTask(todo)}
              disabled={deletingTodoId !== null}
              className="rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition hover:bg-surface-secondary disabled:opacity-50"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDeleteTask(todo)}
              disabled={deletingTodoId !== null}
              className="rounded-lg border border-border px-3 py-2 text-sm text-danger transition hover:bg-danger/10 disabled:opacity-50"
            >
              {deletingTodoId === todo._id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
