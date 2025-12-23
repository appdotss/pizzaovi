// hooks/useRoleNavigation.ts
import { ADMIN_PATH } from "@/constants/navigation";
import { Role } from "@/types/user";
import { getUser } from "@/utils";
import {
  RelativePathString,
  useRootNavigationState,
  useRouter,
} from "expo-router";
import { useMemo } from "react";

type NavigationType = "home" | "settings" | "success";

export const useRoleNavigation = () => {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();

  const user = useMemo(() => getUser(), []);

  const navigateByRole = (type: NavigationType = "home") => {
    if (!rootNavigationState?.key) {
      return;
    }

    const roleBasedPaths = roleBasedPath();
    const role = user?.role as Role;
    const path = roleBasedPaths[role]?.[type];

    if (path) {
      router.replace(path);
    }
  };

  return { navigateByRole, role: user?.role };
};

export const roleBasedPath = () => ({
  Manager: {
    home: ADMIN_PATH.LOGIN_SUCCESS_ADMIN,
    settings: ADMIN_PATH.APP_SETTINGS,
    orders: ADMIN_PATH.RESTAURANT_SETTING,
    success: ADMIN_PATH.LOGIN_SUCCESS_ADMIN,
  },
  Admin: {
    home: ADMIN_PATH.LOGIN_SUCCESS_ADMIN,
    settings: ADMIN_PATH.APP_SETTINGS,
    orders: ADMIN_PATH.RESTAURANT_SETTING,
    success: ADMIN_PATH.LOGIN_SUCCESS_ADMIN,
  },
  user: {
    home: "" as RelativePathString,
    settings: "" as RelativePathString,
    orders: "" as RelativePathString,
    success: "" as RelativePathString,
  },
});
