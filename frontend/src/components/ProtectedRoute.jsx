import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../AuthContext.jsx";

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, isLoading, user, authError } =
    useContext(AuthContext);

  if (isLoading) {
    return <p>Verifying authentication...</p>;
  }

  if (authError) {
    return <p>Unable to verify your session. Please try again.</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/todos" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
