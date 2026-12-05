// Responsibility: Fetching Todo data and managing its related state.
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import { apiRequest } from "./utils/apiRequest.js";
import API_BASE_URL from "./utils/api.js";

export const useTodos = (token, tokenSetup, searchParam, limitParam) => {
  const query = new URLSearchParams({});

  if (searchParam) {
    query.set("search", searchParam);
  }
  if (limitParam) {
    query.set("limit", limitParam);
  }
  const queryString = query.toString();

  // tasks: array of objs from db where todo is obj then todo.task is task
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  // store error messages when fetching/loading (GET) todos.
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    async function fetchTodos() {
      try {
        setError("");
        setLoading(true);

        const response = await apiRequest(
          // toString() converts the URLSearchParams object into a query string.
          queryString
            ? `${API_BASE_URL}/todos?${queryString}`
            : `${API_BASE_URL}/todos`,
          "GET",
          {},
          token,
          tokenSetup,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch todos");
        }

        const todos = await response.json();
        setTasks(todos);
      } catch (caughtError) {
        setError(caughtError.message);
        console.error(caughtError);
      } finally {
        setLoading(false);
      }
    }

    fetchTodos();
  }, [token, tokenSetup, searchParam, limitParam]);

  return {
    tasks,
    setTasks,
    loading,
    error,
  };
};
