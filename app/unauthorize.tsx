import LockedIcon from "@/assets/svg/LockedIcon";
import ThemedButton from "@/components/common/ThemedButton";
import ThemedText from "@/components/ThemedText";
import { useRoleNavigation } from "@/hooks/useRoleNavigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { BackHandler, Dimensions, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

const { width } = Dimensions.get("window");

export default function Unauthorize() {
  const theme = useTheme() as Theme;
  const { navigateByRole } = useRoleNavigation();
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigateByRole("home");
        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [navigateByRole])
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.iconContainer}>
        <View
          style={[styles.iconCircle, { backgroundColor: theme.colors.error }]}
        >
          <LockedIcon size={50} color={theme.colors.onSecondary} />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <ThemedText
          variant="title"
          style={[styles.title, { color: theme.colors.text }]}
        >
          Access Denied
        </ThemedText>

        <ThemedText
          variant="body"
          style={[styles.description, { color: theme.colors.text }]}
        >
          You don't have permission to access this page. Please contact your
          administrator if you believe this is an error.
        </ThemedText>

        <View style={styles.buttonContainer}>
          <ThemedButton
            rippleColor={theme.colors.secondary}
            mode="outlined"
            textColor={theme.colors.primary}
            style={styles.button}
            variant="secondary"
            onPress={() => navigateByRole("home")}
            maxFontSizeMultiplier={common.maxFontSizeMultiplier}
          >
            Go to Home
          </ThemedButton>
        </View>
      </View>

      <View style={styles.decorationContainer}>
        <View
          style={[
            styles.decorationCircle,
            {
              backgroundColor: theme.colors.primary,
              opacity: 0.1,
            },
          ]}
        />
        <View
          style={[
            styles.decorationCircle2,
            {
              backgroundColor: theme.colors.primary,
              opacity: 0.05,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    position: "relative",
    overflow: "hidden",
  },
  iconContainer: {
    marginBottom: 30,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    zIndex: 1,
  },
  title: {
    marginBottom: 16,
    textAlign: "center",
    fontFamily: "EBGaramond_600SemiBold",
  },
  description: {
    fontSize: RFValue(16),
    textAlign: "center",
    marginBottom: 32,
    lineHeight: RFValue(24),
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    flexWrap: "wrap",
    gap: 12,
  },
  button: {
    maxWidth: 150,
    borderRadius: 10,
  },
  decorationContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
  decorationCircle: {
    position: "absolute",
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    top: -width * 0.2,
    right: -width * 0.2,
  },
  decorationCircle2: {
    position: "absolute",
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    bottom: -width * 0.2,
    left: -width * 0.2,
  },
});
