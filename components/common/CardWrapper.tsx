import useBoxShadow from "@/hooks/useBoxShadow";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { spacing } from "@/utils/units";
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { TouchableRipple, useTheme } from "react-native-paper";

export default function CardWrapper({
  children,
  style,
  shadowVariant = "card",
  pressable = false,
  onPress,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  shadowVariant?: "default" | "card";
  pressable?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme() as Theme;
  const { CardShadowStyle, homePageCardShadowStyle } = useBoxShadow();
  const styles = stylesCss(theme);
  return pressable ? (
    <TouchableRipple
      borderless
      onPress={onPress}
      style={[
        styles.orderCard,
        style,
        shadowVariant === "card" ? CardShadowStyle : homePageCardShadowStyle,
      ]}
    >
      {children}
    </TouchableRipple>
  ) : (
    <View
      style={[
        styles.orderCard,
        style,
        shadowVariant === "card" ? CardShadowStyle : homePageCardShadowStyle,
      ]}
    >
      {children}
    </View>
  );
}
const stylesCss = (theme: Theme) =>
  StyleSheet.create({
    orderCard: {
      padding: spacing.sm,
      marginBottom: common.listSpacing,
      borderRadius: common.borderRadius.card,
      backgroundColor: theme.colors.background,
    },
  });
