import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import mergeStyles from "@/utils/mergeStyles";
import { spacing } from "@/utils/units";
import React from "react";
import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import {
  ButtonProps,
  Button as PaperButton,
  useTheme,
} from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";

type Variant =
  | "primary"
  | "secondary"
  | "outlined"
  | "text"
  | "danger"
  | "dangerOutlined"
  | "small";

interface Props extends ButtonProps {
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  isFlexible?: boolean;
}

const ThemedButton: React.FC<Props> = ({
  variant = "primary",
  style,
  fullWidth = false,
  isFlexible = true,
  labelStyle,
  ...rest
}) => {
  const { colors } = useTheme<Theme>();
  const styles = stylesCss(colors);
  const rippleColor = {
    primary: colors.primary,
    secondary: colors.secondary,
    dangerOutlined: colors.error,
    danger: colors.error,
    outlined: colors.primary,
    text: colors.primary,
    small: colors.primary,
  };
  return (
    <PaperButton
      style={mergeStyles(
        [
          styles.button,
          styles[variant],
          { width: fullWidth ? "100%" : "auto" },
          isFlexible && { flex: 1 },
        ],
        style
      )}
      labelStyle={[styles.label, styles[`${variant}Label`], labelStyle]}
      rippleColor={rippleColor[variant] || colors.secondary}
      maxFontSizeMultiplier={common.maxFontSizeMultiplier}
      {...rest}
    />
  );
};

const stylesCss = (colors: Theme["colors"]) =>
  StyleSheet.create({
    button: {
      borderRadius: common.borderRadius.button,
      justifyContent: "center",
    },
    label: {
      fontSize: RFValue(14),
      fontFamily: "QuattrocentoSans_400Regular",
      color: colors.white,
    },
    small: {
      backgroundColor: colors.secondary,
    },
    // Variants
    smallLabel: {
      color: colors.white,
      padding: 0,
      paddingVertical: spacing.xs,
      fontSize: RFValue(11),
      lineHeight: RFValue(17),
      textAlign: "center",
      marginVertical: 0,
      marginHorizontal: 0,
    },
    primary: {
      backgroundColor: colors.primary,
    },
    primaryLabel: {
      textAlign: "center",
      lineHeight: RFValue(18),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      paddingVertical: s(2),
      color: colors.white,
    },

    secondary: {
      backgroundColor: colors.secondary,
    },
    secondaryLabel: {
      textAlign: "center",
      lineHeight: RFValue(18),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      color: colors.onSecondary,
      paddingVertical: s(2),
    },

    outlined: {
      borderColor: "#6200ee",
      borderWidth: 1,
    },
    outlinedLabel: {
      color: "#6200ee",
    },

    text: {
      backgroundColor: "transparent",
    },
    textLabel: {
      color: "#6200ee",
    },

    danger: {
      backgroundColor: colors.error,
    },
    dangerOutlined: {
      borderColor: colors.error,
    },
    dangerLabel: {
      color: colors.onSecondary,
      textAlign: "center",
      lineHeight: RFValue(18),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      paddingVertical: s(2),
    },
    dangerOutlinedLabel: {
      color: colors.error,
      textAlign: "center",
      lineHeight: RFValue(18),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      paddingVertical: s(2),
    },
  });

export default ThemedButton;
