import { Theme } from "@/theme/ThemeProvider";
import React, { useEffect } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "react-native-paper";
import Animated, {
  cancelAnimation,
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { s } from "react-native-size-matters";

export type SkeletonVariant =
  | "text"
  | "chip"
  | "card"
  | "image"
  | "circle"
  | "rectangle";

interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  shimmerEnabled?: boolean;
  count?: number;
  gap?: number;
  horizontal?: boolean;
  fullWidth?: boolean;
}

const Skeleton: React.FC<SkeletonProps> = ({
  variant = "rectangle",
  width,
  height,
  borderRadius,
  style,
  shimmerEnabled = true,
  count = 1,
  gap = 8,
  horizontal = false,
  fullWidth = false,
}) => {
  const { colors } = useTheme() as Theme;

  const getDimensionStyle = () => {
    let styles = {};

    switch (variant) {
      case "text":
        styles = {
          width: width || "100%",
          height: height || s(16),
          borderRadius: borderRadius || s(4),
        };
        break;
      case "chip":
        styles = {
          width: width || s(80),
          height: height || s(32),
          borderRadius: borderRadius || s(16),
        };
        break;
      case "card":
        styles = {
          width: width || "100%",
          height: height || s(120),
          borderRadius: borderRadius || s(8),
        };
        break;
      case "image":
        styles = {
          width: width || s(100),
          height: height || s(100),
          borderRadius: borderRadius || s(8),
        };
        break;
      case "circle":
        styles = {
          width: width || s(40),
          height: height || s(40),
          borderRadius: borderRadius || s(20),
        };
        break;
      case "rectangle":
      default:
        styles = {
          width: width || "100%",
          height: height || s(40),
          borderRadius: borderRadius || s(4),
        };
        break;
    }

    return styles;
  };

  const pulseValue = useSharedValue(0);

  useEffect(() => {
    if (shimmerEnabled) {
      pulseValue.value = 0;

      pulseValue.value = withRepeat(
        withTiming(1, {
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      );
    }

    return () => {
      cancelAnimation(pulseValue);
    };
  }, [shimmerEnabled, pulseValue]);
  const animatedStyle = useAnimatedStyle(() => {
    const baseColor = colors.skeleton;
    const highlightColor = colors.background;

    const backgroundColor = interpolateColor(
      pulseValue.value,
      [0, 0.5, 1],
      [baseColor, highlightColor, baseColor]
    );

    return {
      ...StyleSheet.absoluteFillObject,
      backgroundColor,
    };
  });

  const containerStyle = horizontal
    ? [styles.horizontalContainer, { gap }]
    : [styles.verticalContainer, { gap }];

  const renderSkeletons = () => {
    return Array.from({ length: count }).map((_, index) => (
      <View
        key={index}
        style={[
          styles.skeleton,
          getDimensionStyle(),
          style,
          fullWidth && { width: "100%" },
        ]}
      >
        {shimmerEnabled ? (
          <Animated.View
            style={[StyleSheet.absoluteFillObject, animatedStyle]}
          />
        ) : (
          <View
            style={[
              StyleSheet.absoluteFillObject,
              { backgroundColor: colors.surfaceVariant },
            ]}
          />
        )}
      </View>
    ));
  };

  return <View style={containerStyle}>{renderSkeletons()}</View>;
};

const styles = StyleSheet.create({
  skeleton: {
    overflow: "hidden",
    position: "relative",
  },
  verticalContainer: {
    flexDirection: "column",
  },
  horizontalContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});

export default Skeleton;
