import { notificationsAtom } from "@/atoms/notificationAtom";
import { Theme } from "@/theme/ThemeProvider";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAtomValue } from "jotai";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Badge, useTheme } from "react-native-paper";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";

interface NotificationBellProps {
  color?: string;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ color }) => {
  const { colors } = useTheme() as Theme;
  const notifications = useAtomValue(notificationsAtom);
  const count = notifications.length || 0;
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const styles = stylesSheet(colors);

  useEffect(() => {
    if (count && count >= 1) {
      const startRinging = () => {
        rotation.value = withSequence(
          withTiming(-12, { duration: 120, easing: Easing.inOut(Easing.ease) }),
          withTiming(12, { duration: 120, easing: Easing.inOut(Easing.ease) }),
          withTiming(-10, { duration: 110, easing: Easing.inOut(Easing.ease) }),
          withTiming(10, { duration: 110, easing: Easing.inOut(Easing.ease) }),
          withTiming(-5, { duration: 100, easing: Easing.inOut(Easing.ease) }),
          withTiming(5, { duration: 100, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 100, easing: Easing.inOut(Easing.ease) }),
          withDelay(3000, withTiming(0, { duration: 100 }))
        );
      };

      const interval = setInterval(startRinging, 3000);
      startRinging();

      return () => clearInterval(interval);
    } else {
      cancelAnimation(rotation);
      rotation.value = 0;
    }
  }, [count]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  // const handlePress = () => {
  //   scale.value = withSequence(
  //     withTiming(0.9, { duration: 100, easing: Easing.inOut(Easing.ease) }),
  //     withTiming(1, { duration: 100, easing: Easing.inOut(Easing.ease) })
  //   );
  //   if (onPress) {
  //     onPress();
  //   }
  // };

  return (
    <View style={styles.container}>
      <Animated.View style={animatedStyle}>
        <MaterialCommunityIcons name="bell-outline" size={24} color={color} />
      </Animated.View>
      {count && count > 0 && (
        <Badge
          theme={{
            colors: {
              error: colors.text,
            },
          }}
          style={styles.notificationBadge}
          size={15}
        >
          {count > 99 ? "99+" : count}
        </Badge>
      )}
    </View>
  );
};

const stylesSheet = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      position: "relative",
      justifyContent: "center",
      alignItems: "center",
    },
    notificationBadge: {
      position: "absolute",
      right: -3,
      top: -3,
      color: colors.onPrimary,
      backgroundColor: colors.text,
    },
  });

export default NotificationBell;
