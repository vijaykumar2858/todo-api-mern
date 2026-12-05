// Responsibility: Manage and share authentication state (JWT, login status, and user information) across the React application.

import { createContext, useCallback, useEffect, useState } from "react";
import { apiRequest } from "./utils/apiRequest.js";
import API_BASE_URL from "./utils/api.js";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  // Verification status due to a server or network error.
  const [authError, setAuthError] = useState(false);

  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const tokenSetup = useCallback((newToken, isLoggedIn) => {
    if (newToken) {
      localStorage.setItem("token", newToken);
    } else {
      localStorage.removeItem("token");
    }
    setToken(newToken);
    setIsAuthenticated(isLoggedIn);
  }, []);

  useEffect(() => {
    async function verifyUser() {
      if (!token) {
        setUser(null);
        setIsAuthenticated(false);
        setAuthError(false);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setAuthError(false);

        const response = await apiRequest(
          `${API_BASE_URL}/auth/me`,
          "GET",
          {},
          token,
          tokenSetup,
        );

        if (response.status === 401) {
          tokenSetup(null, false);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to verify user");
        }

        const userData = await response.json();
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error(error);
        setAuthError(true);
      } finally {
        setIsLoading(false);
      }
    }

    verifyUser();
  }, [token, tokenSetup]);

  const value = {
    token,
    isAuthenticated,
    tokenSetup,
    user,
    isLoading,
    authError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
