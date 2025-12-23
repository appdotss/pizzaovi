import { useAppSettings } from "@/hooks/useAppSettings";
import { useRoleNavigation } from "@/hooks/useRoleNavigation";
import { getUser } from "@/utils";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useRef } from "react";
import { LogBox, useColorScheme } from "react-native";
import { withNetworkStatus } from "../withNetworkStatus";

function Main() {
  useAppSettings();
  const colorScheme = useColorScheme();

  const user = useMemo(() => getUser(), []);
  const isLogin = !!user?.userAccess?.access_token;

  const { navigateByRole } = useRoleNavigation();

  const hasNavigated = useRef(false);

  useEffect(() => {
    if (isLogin && !hasNavigated.current) {
      navigateByRole("success");
      hasNavigated.current = true;
    }
  }, [isLogin, navigateByRole]);
  LogBox.ignoreAllLogs();
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          navigationBarColor: "#000",
          animation: "slide_from_right",
          animationTypeForReplace: "pop",
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="+not-found" />
        <Stack.Screen name="(auth)" />
      </Stack>
      <StatusBar
        style={colorScheme === "dark" ? "light" : "dark"}
        backgroundColor={colorScheme === "dark" ? "#000" : "#f9f9f9"}
      />
    </>
  );
}

export default withNetworkStatus(Main);
