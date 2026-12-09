import { useContext } from "react";
import {
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";

import { AuthContext } from "./AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/Signup.jsx";
import { TodoPage } from "./pages/TodoPage.jsx";
import { useTheme } from "./ThemeContext.jsx";

function NotFound() {
  return <h1>404 — Page Not Found.</h1>;
}

export function Auth() {
  const { isAuthenticated, isLoading,  } = useContext(AuthContext);

  if (isLoading) {
    return <p>Verifying authentication...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to="/todos" replace />;
  }

  return <Outlet />;
}

export function Header() {
  const { isAuthenticated, tokenSetup, user } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="header-container">
        <NavLink to="/todos" className="app-brand">
          <span className="brand-icon">✓</span>
          <span>TaskFlow</span>
        </NavLink>

        {isAuthenticated && (
          <nav className="header-nav">
            <NavLink
              to="/todos"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Tasks
            </NavLink>

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>
        )}

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          {isAuthenticated && (
            <button
              type="button"
              className="logout-button"
              onClick={() => tokenSetup(null, false)}
            >
              Log Out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function App() {
  const location = useLocation();

  const isAuthRoute = location.pathname.startsWith("/auth");

  return (
    <div className="app-layout">
      {!isAuthRoute && <Header />}

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/auth/login" replace />} />

          <Route path="/auth" element={<Auth />}>
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/todos" element={<TodoPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
