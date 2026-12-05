// Responsibility: Handling the Todo form UI.
import { useEffect } from "react";

export function TodoForm({
  task,
  setTask,
  editTodo,
  setEditTodo,
  isAdding,
  isUpdating,
  handleAddTask,
  handleChange,
  formError,
  deleteError,
  inputElement,
}) {
  useEffect(() => {
    inputElement.current?.focus();
  }, [inputElement]);

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 text-lg font-semibold text-text-primary">
        {editTodo === null ? "Add a new task" : "Update task"}
      </h3>

      <form
        onSubmit={handleAddTask}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={handleChange}
          ref={inputElement}
          className="min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-3 text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
        />

        {editTodo === null ? (
          <button
            type="submit"
            disabled={isAdding}
            className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isAdding ? "Adding..." : "+ Add Task"}
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isUpdating}
              className="flex-1 rounded-lg bg-primary px-5 py-3 font-medium text-white transition hover:bg-primary-hover disabled:opacity-60"
            >
              {isUpdating ? "Updating..." : "Update"}
            </button>

            <button
              type="button"
              onClick={() => {
                setTask("");
                setEditTodo(null);
              }}
              disabled={isUpdating}
              className="rounded-lg border border-border px-4 py-3 text-text-secondary transition hover:bg-surface-secondary"
            >
              Cancel
            </button>
          </div>
        )}
      </form>

      {formError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {formError}
        </p>
      )}

      {deleteError && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {deleteError}
        </p>
      )}
    </div>
  );
}
