import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import {
  ActivityIndicator,
  ActivityIndicatorProps,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { Portal, useTheme } from "react-native-paper";
interface props extends ActivityIndicatorProps {
  isLoading: boolean;
  size?: "small" | "large";
  color?: string;
  backDropColor?: string;
  withPortal?: boolean;
}
const LoadingIndicator = ({
  isLoading,
  size = "large",
  color,
  backDropColor = "rgba(0, 0, 0, 0.5)",
  withPortal = true,
  ...props
}: props) => {
  const styles = stylesCss({ backDropColor });
  const { colors } = useTheme() as Theme;
  if (!isLoading) {
    return null;
  }

  return (
    <>
      {!withPortal ? (
        <View style={styles.loading}>
          <ActivityIndicator
            animating
            size={size}
            color={color ?? colors.secondary}
            {...props}
          />
        </View>
      ) : (
        <Portal>
          <View style={styles.loading}>
            <ActivityIndicator
              animating
              size={size}
              color={color ?? colors.secondary}
            />
          </View>
        </Portal>
      )}

      <StatusBar
        backgroundColor={
          backDropColor === "transparent" ? "transparent" : "rgba(0, 0, 0, 0.7)"
        }
        translucent
        barStyle={
          backDropColor !== "transparent" ? "light-content" : "dark-content"
        }
      />
    </>
  );
};

const stylesCss = ({ backDropColor }: { backDropColor: string }) =>
  StyleSheet.create({
    loading: {
      position: "absolute",
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: backDropColor,
    },
  });

export default LoadingIndicator;
