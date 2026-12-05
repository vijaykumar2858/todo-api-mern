// Responsibilities: Todo page logic and UI

import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useSearchParams } from "react-router-dom";
import { AuthContext } from "../AuthContext.jsx";
import { TaskList } from "../components/TaskList.jsx";
import { TodoForm } from "../components/TodoForm.jsx";
import { useTodos } from "../useTodos.js";
import { apiRequest } from "../utils/apiRequest.js";
import API_BASE_URL from "../utils/api.js";

function TodoSearch() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") || "",
  );

  const [limitInput, setLimitInput] = useState(
    () => searchParams.get("limit") || "",
  );

  const [limitError, setLimitError] = useState("");

  useEffect(() => {
    setSearchInput(searchParams.get("search") || "");
    setLimitInput(searchParams.get("limit") || "");
    setLimitError("");
  }, [searchParams]);

  function handleSearchInput(e) {
    setSearchInput(e.target.value);
  }

  function handleLimitInput(e) {
    setLimitError("");
    setLimitInput(e.target.value);
  }

  function isValidLimit(str) {
    const num = Number(str);
    return Number.isInteger(num) && num > 0;
  }

  function handleUrl() {
    const query = new URLSearchParams();

    if (searchInput.trim()) {
      query.set("search", searchInput.trim());
    }

    if (limitInput) {
      if (isValidLimit(limitInput)) {
        query.set("limit", limitInput);
      } else {
        setLimitError("Limit must be a positive integer.");
        return;
      }
    }

    setSearchParams(query);
  }

  function handleClear() {
    setSearchInput("");
    setLimitInput("");
    setLimitError("");
    setSearchParams({});
  }

  return (
    <div className="mb-5 flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchInput}
          onChange={handleSearchInput}
          className="min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
        />

        <input
          type="number"
          min="1"
          placeholder="Limit"
          value={limitInput}
          onChange={handleLimitInput}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none sm:w-28"
        />
      </div>

      <button
        type="button"
        onClick={handleUrl}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
      >
        Apply
      </button>

      {limitError && (
        <p className="text-sm text-danger sm:self-center" role="alert">
          {limitError}
        </p>
      )}

      {(searchParams.get("search") || searchParams.get("limit")) && (
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-secondary"
        >
          Clear
        </button>
      )}
    </div>
  );
}

export function TodoPage() {
  const { token, tokenSetup } = useContext(AuthContext);

  const [searchParams] = useSearchParams();

  const searchParam = searchParams.get("search") || "";
  const limitParam = searchParams.get("limit") || "";

  const { tasks, setTasks, loading, error } = useTodos(
    token,
    tokenSetup,
    searchParam,
    limitParam,
  );

  const [task, setTask] = useState("");
  const [editTodo, setEditTodo] = useState(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deletingTodoId, setDeletingTodoId] = useState(null);

  const [deleteError, setDeleteError] = useState("");
  const [formError, setFormError] = useState("");

  const inputElement = useRef(null);

  const incompleteTaskCount = useMemo(
    () => tasks.filter((todo) => todo.completed === false).length,
    [tasks],
  );

  async function updateTodo() {
    setIsUpdating(true);

    try {
      setFormError("");

      const response = await apiRequest(
        `${API_BASE_URL}/todos/${editTodo._id}`,
        "PATCH",
        { task },
        token,
        tokenSetup,
      );

      if (!response.ok) {
        setFormError("Failed to update todo");
        throw new Error("Failed to update todo");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setIsUpdating(false);
    }
  }

  async function updateComplete(todo, updatedStatus) {
    try {
      const response = await apiRequest(
        `${API_BASE_URL}/todos/${todo._id}`,
        "PATCH",
        { completed: updatedStatus },
        token,
        tokenSetup,
      );

      if (!response.ok) {
        throw new Error("Failed to update todo");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  async function handleAddTask(e) {
    e.preventDefault();

    if (task.trim() === "") {
      setFormError("Please enter a task.");
      return;
    }

    if (editTodo === null) {
      const taskExists = tasks.some((todo) => todo.task === task.trim());

      if (taskExists) {
        setFormError("Task already exists");
        return;
      }

      async function addTodo() {
        setIsAdding(true);

        try {
          setFormError("");

          const response = await apiRequest(
            `${API_BASE_URL}/todos`,
            "POST",
            {
              task,
              completed: false,
            },
            token,
            tokenSetup,
          );

          if (!response.ok) {
            setFormError("Failed to create todo");
            throw new Error("Failed to create todo");
          }

          const newTodo = await response.json();

          setTasks((previousTasks) => [...previousTasks, newTodo]);

          return true;
        } catch (error) {
          setFormError("Unable to connect to the server. Please try again.");

          console.error(error);
          return false;
        } finally {
          setIsAdding(false);
        }
      }

      const success = await addTodo();

      if (!success) return;

      setTask("");
    } else {
      const taskExists = tasks.some(
        (todo) => todo._id !== editTodo._id && todo.task === task.trim(),
      );

      if (taskExists) {
        setFormError("Task already exists");
        return;
      }

      const updatedTodo = await updateTodo();

      if (updatedTodo) {
        setTasks((previousTasks) =>
          previousTasks.map((todo) =>
            todo._id === updatedTodo._id ? updatedTodo : todo,
          ),
        );

        setEditTodo(null);
        setTask("");
      }
    }
  }

  function handleChange(e) {
    setTask(e.target.value);
    setFormError("");
  }

  async function handleDeleteTask(todoToDelete) {
    async function deleteTodo() {
      setDeletingTodoId(todoToDelete._id);

      try {
        setDeleteError("");

        const response = await apiRequest(
          `${API_BASE_URL}/todos/${todoToDelete._id}`,
          "DELETE",
          {},
          token,
          tokenSetup,
        );

        if (!response.ok) {
          setDeleteError("Failed to delete todo");
          throw new Error("Failed to delete todo");
        }

        return await response.json();
      } catch (error) {
        setDeleteError("Unable to connect to the server. Please try again.");

        console.error(error);
        return false;
      } finally {
        setDeletingTodoId(null);
      }
    }

    const deletedTodo = await deleteTodo();

    if (deletedTodo) {
      setTasks((previousTasks) =>
        previousTasks.filter((todo) => todo._id !== todoToDelete._id),
      );
    }
  }

  const handleEditTask = useCallback((todoToEdit) => {
    setEditTodo(todoToEdit);
    setTask(todoToEdit.task);
  }, []);

  async function handleToggleTask(todo) {
    const updatedStatus = !todo.completed;

    const updatedTodo = await updateComplete(todo, updatedStatus);

    if (updatedTodo) {
      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === updatedTodo._id ? updatedTodo : item,
        ),
      );
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-text-secondary">
        Loading your tasks...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-danger/20 bg-danger/5 p-6 text-center">
        <p className="font-medium text-danger">Unable to load your tasks.</p>
        <p className="mt-2 text-sm text-text-secondary">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Page Heading */}

      <div className="mb-7">
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          My Tasks
        </h1>

        <p className="text-sm text-text-secondary">
          Organize your work and keep track of your progress.
        </p>
      </div>

      {/* Task Summary */}

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">Total Tasks</p>

          <p className="mt-1 text-2xl font-bold text-text-primary">
            {tasks.length}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">Pending Tasks</p>

          <p className="mt-1 text-2xl font-bold text-primary">
            {incompleteTaskCount}
          </p>
        </div>
      </div>

      {/* Todo Form */}

      <div className="mb-6">
        <TodoForm
          task={task}
          setTask={setTask}
          editTodo={editTodo}
          setEditTodo={setEditTodo}
          isAdding={isAdding}
          isUpdating={isUpdating}
          handleAddTask={handleAddTask}
          handleChange={handleChange}
          formError={formError}
          deleteError={deleteError}
          inputElement={inputElement}
        />
      </div>

      {/* Task List Container */}

      <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-text-primary">
            Your Tasks
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            {incompleteTaskCount} tasks remaining
          </p>
        </div>

        {/* Search and Limit */}

        <TodoSearch />

        {/* Task List */}

        <TaskList
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
          deletingTodoId={deletingTodoId}
          onToggleTask={handleToggleTask}
          searchParam={searchParam}
        />

        <div className="mt-5 border-t border-border pt-4 text-sm text-text-secondary">
          Showing {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </div>
      </section>
    </div>
  );
}
