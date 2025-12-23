import AuthGuard from "@/components/Auth/AuthGuard";
import { useAppSettings } from "@/hooks/useAppSettings";
import { Stack } from "expo-router";
import React from "react";

export default function _layout() {
  const { isLoading } = useAppSettings();
  if (isLoading) {
    return null;
  }
  return (
    <AuthGuard>
      <Stack screenOptions={{ headerShown: false }} initialRouteName="(tabs)">
        <Stack.Screen
          name="(tabs)"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />
        <Stack.Screen
          name="app-setting"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />
        <Stack.Screen
          name="restaurant-setting"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />

        <Stack.Screen
          name="language"
          options={{ animation: "slide_from_right" }}
        />
        <Stack.Screen
          name="printer"
          options={{ animation: "slide_from_right" }}
        />
        <Stack.Screen
          name="printer-star"
          options={{ animation: "slide_from_right" }}
        />
        <Stack.Screen
          name="printer-epson"
          options={{ animation: "slide_from_right" }}
        />
        <Stack.Screen
          name="profile"
          options={{ animation: "slide_from_right" }}
        />
        <Stack.Screen
          name="restaurant-configuration"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />
        <Stack.Screen
          name="other-pages/[pageTitle]"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />
        <Stack.Screen
          name="order-details"
          options={{
            animation: "slide_from_right",
            animationTypeForReplace: "pop",
          }}
        />
      </Stack>
    </AuthGuard>
  );
}
