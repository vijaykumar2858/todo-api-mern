// Responsibility: What each role is allowed to do

export const rolePermissions = {
  user: ["todo:create", "todo:read:own", "todo:update:own", "todo:delete:own"],
  moderator: [
    "todo:create",
    "todo:read:any",
    "todo:update:any",
    "todo:delete:any",
  ],
  admin: [
    "todo:create",
    "todo:read:any",
    "todo:update:any",
    "todo:delete:any",
    "user:create",
    "user:read",
    "user:update",
    "user:delete",
    "user:role:update",
  ],
};
