import { Role } from "@/types/user";
export type Action = "view" | "create" | "update" | "delete";
export type actionType =
  | "dashboard"
  | "notification"
  | "orders"
  | "profile"
  | "language"
  | "printer"
  | "logout"
  | "payments"
  | "employee_management"
  | "restaurant_configuration"
  | "inventory_management"
  | "process_payments"
  | "recipe_management";
export type Permission = `${Action}_${actionType}` | "all";

export const permissions: Record<Role, Permission[]> = {
  Admin: ["all"],
  Manager: ["all"],
  user: [],
};

export const checkPermission = (
  role: Role,
  action: Action,
  type: actionType
) => {
  return (
    permissions[role]?.includes("all") ||
    permissions[role]?.includes(`${action}_${type}`)
  );
};

export const rolePermissions: Record<Role, Record<string, string[]>> = {
  Admin: {
    all: ["view", "create", "update", "delete"],
  },
  Manager: {
    all: ["view", "create", "update", "delete"],
  },
  user: {},
};

export const checkRoutePermission = (
  role: Role,
  route: string,
  action: string
) => {
  const permissions = rolePermissions[role];

  if (!permissions) return false;
  if (permissions["all"]?.includes(action)) return true;

  return permissions[route]?.includes(action) || false;
};
