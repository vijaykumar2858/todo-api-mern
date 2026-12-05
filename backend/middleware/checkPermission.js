import { rolePermissions } from "../authorization/permission.js";
import { AppError } from "../errors/AppError.js";
import { findUserById } from "../services/user.js";

export const requirePermission =
  (requiredOwnPermission, requiredAnyPermission) => async (req, res, next) => {
    const user = await findUserById(req.user.userId);
    req.user.role = user.role;
    const role = req.user.role;

    let selectedPermission;

    if (requiredAnyPermission === undefined) {
      // Single-permission route
      selectedPermission = requiredOwnPermission;
    } else {
      // Role-based: own vs any route
      if (role === "user") {
        selectedPermission = requiredOwnPermission;
      } else if (role === "moderator" || role === "admin") {
        selectedPermission = requiredAnyPermission;
      } else {
        throw new AppError("Invalid user role", 403);
      }
    }

    req.user.permission = selectedPermission;
    const rolePermissionList = rolePermissions[role];
    if (!rolePermissionList.includes(selectedPermission)) {
      throw new AppError("Forbidden", 403);
    }
    next();
  };
