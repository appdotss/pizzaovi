import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const LoadingScreen = ({
  isExtraPageContentLoading,
  colorScheme,
}: {
  isExtraPageContentLoading: boolean;
  colorScheme: string;
}) => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (isExtraPageContentLoading) {
      // Animate the opacity for blinking effect
      opacity.value = withRepeat(
        withTiming(0.5, { duration: 500, easing: Easing.linear }),
        -1, // Repeat infinitely
        true // Reverse the animation
      );
    } else {
      // Reset opacity when loading stops
      opacity.value = withTiming(1, { duration: 300 });
    }
  }, [isExtraPageContentLoading, opacity]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });
  if (isExtraPageContentLoading) {
    const isDarkMode = colorScheme === "dark";
    const backgroundColor = isDarkMode ? "#333333" : "#f9f9f9";
    const imageSource = isDarkMode
      ? require("../../assets/images/dark-logo.png")
      : require("../../assets/images/light-logo.png");

    // Animated style for image opacity

    return (
      <View style={[styles.container, { backgroundColor }]}>
        <Animated.Image
          source={imageSource}
          style={[styles.image, animatedStyle]}
          resizeMode="contain"
        />
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "70%",
    height: "70%",
  },
});

export default LoadingScreen;
