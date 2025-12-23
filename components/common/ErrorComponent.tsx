import ThemedText from "@/components/ThemedText";
import common from "@/theme/common";
import { margin, padding, Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { TouchableRipple, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";

interface ErrorComponentProps {
  error?: Error | unknown;
  message?: string;
  onRetry?: () => void;
  fullScreen?: boolean;
}

const ErrorComponent: React.FC<ErrorComponentProps> = ({
  error,
  message = "Something went wrong",
  onRetry,
  fullScreen = false,
}) => {
  const { colors } = useTheme() as Theme;
  const styles = styleSheet(colors);

  // Get a meaningful error message
  const errorMessage = React.useMemo(() => {
    if (message) return message;

    if (error instanceof Error) {
      return error.message || "An unexpected error occurred";
    }

    if (typeof error === "string") {
      return error;
    }

    return "Something went wrong. Please try again.";
  }, [error, message]);

  const containerStyle = fullScreen
    ? [styles.container, styles.fullScreen]
    : styles.container;

  return (
    <View style={containerStyle}>
      <View style={styles.content}>
        <ThemedText style={styles.errorIcon}>!</ThemedText>
        <ThemedText style={styles.errorTitle}>Oops!</ThemedText>
        <ThemedText style={styles.errorMessage}>{errorMessage}</ThemedText>

        {onRetry && (
          <TouchableRipple
            style={styles.retryButton}
            onPress={onRetry}
            borderless
          >
            <ThemedText style={styles.retryText}>Try Again</ThemedText>
          </TouchableRipple>
        )}
      </View>
    </View>
  );
};

const styleSheet = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      padding: padding.lg,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background,
    },
    fullScreen: {
      flex: 1,
    },
    content: {
      alignItems: "center",
      justifyContent: "center",
      padding: padding.lg,
    },
    errorIcon: {
      fontSize: RFValue(30),
      fontWeight: "bold",
      color: colors.error,
      width: s(60),
      height: s(60),
      borderRadius: s(30),
      backgroundColor: colors.errorContainer,
      textAlign: "center",
      lineHeight: s(60),
      marginBottom: margin.md,
    },
    errorTitle: {
      fontSize: RFValue(18),
      fontWeight: "bold",
      color: colors.onBackground,
      marginBottom: margin.sm,
    },
    errorMessage: {
      fontSize: RFValue(14),
      color: colors.onSurfaceVariant,
      textAlign: "center",
      marginBottom: margin.lg,
    },
    retryButton: {
      backgroundColor: colors.secondary,
      paddingVertical: s(3),
      paddingHorizontal: s(12),
      borderRadius: common.borderRadius.button,
      justifyContent: "center",
    },
    retryText: {
      paddingVertical: s(2),
      textAlign: "center",
      lineHeight: RFValue(17),
      fontSize: RFValue(12.5),
      fontFamily: "QuattrocentoSans_400Regular",
      color: colors.onSecondary,
    },
  });

export default ErrorComponent;
