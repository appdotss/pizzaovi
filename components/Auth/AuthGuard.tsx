import { COMMON_ROUTES } from "@/constants/navigation";
import { Role } from "@/types/user";
import { getUser } from "@/utils";
import { checkRoutePermission } from "@/utils/permissions";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import LoadingIndicator from "../LoadingIndicator";

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const user = getUser();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      if (!checkRoutePermission(user.role as Role, pathname, "view")) {
        router.replace(COMMON_ROUTES.UNAUTHORIZE);
      }
    }
    setLoading(false);
  }, [user, router, pathname]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <LoadingIndicator isLoading withPortal={false} />
      </View>
    );
  }

  return children;
};

export default AuthGuard;
