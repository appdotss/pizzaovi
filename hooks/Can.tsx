import React from "react";
import { Action, actionType, checkPermission } from "@/utils/permissions";
import { getUser } from "@/utils";
import { Role } from "@/types/user";

const Can = ({
  action,
  children,
  do: type,
}: {
  action: Action;
  do: actionType;
  children: React.ReactNode;
}) => {
  const user = getUser();
  const hasPermission = checkPermission(user?.role as Role, action, type);
  return hasPermission ? children : null;
};

export default Can;
