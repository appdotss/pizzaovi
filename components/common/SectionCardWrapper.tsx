import useBoxShadow from "@/hooks/useBoxShadow";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { TouchableRipple, useTheme } from "react-native-paper";
import { ms } from "react-native-size-matters";

interface Props extends ViewProps {
  children: React.ReactNode;
  shadowVariant?: "default" | "card";
  pressable?: boolean;
  onPress?: () => void;
}

export default function SectionCardWrapper({
  children,
  style,
  shadowVariant = "card",
  pressable = false,
  onPress,
}: Props) {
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
      backgroundColor: theme.colors.card,
      borderRadius: common?.borderRadius.card,
      padding: ms(14),
    },
  });
