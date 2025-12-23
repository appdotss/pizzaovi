import React from "react";
import { View, ViewProps } from "react-native";
import { useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SafeAreaWrapper({
  children,
  ...props
}: {
  children: React.ReactNode;
} & ViewProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  return (
    <View
      style={{
        paddingBottom: insets.bottom,
        flex: 1,
        backgroundColor: colors.background,
      }}
      {...props}
    >
      {children}
    </View>
  );
}
