import { padding } from "@/theme/ThemeProvider";
import React from "react";
import { View, ViewProps } from "react-native";

export default function PageWrapper({
  children,
  ...props
}: {
  children: React.ReactNode;
} & ViewProps) {
  return (
    <View style={{ padding: padding.md }} {...props}>
      {children}
    </View>
  );
}
