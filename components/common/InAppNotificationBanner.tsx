import { inAppNotificationAtom } from "@/atoms/notificationAtom";
import { Theme } from "@/theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { useAtom } from "jotai";
import React, { useEffect } from "react";
import { StyleSheet, Vibration, View } from "react-native";
import { Text, useTheme } from "react-native-paper";
import Animated, {
  SlideInUp,
  SlideOutUp,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function InAppNotificationBanner() {
  const [notif, setNotif] = useAtom(inAppNotificationAtom);
  const theme = useTheme<Theme>();
  const insets = useSafeAreaInsets();

  const notificationIdSV = useSharedValue<string | number | undefined>(
    undefined
  );

  const dismissNotification = (id: string | number | undefined) => {
    setNotif((prev) => {
      const currentId = prev?.messageId || prev?.timestamp;
      if (currentId === id) {
        return null;
      }
      return prev;
    });
  };

  useEffect(() => {
    if (notif) {
      const id = notif.messageId || notif.timestamp;
      notificationIdSV.value = id;

      Vibration.vibrate(1000);
      cancelAnimation(translateX);
      translateX.value = 0;

      const timer = setTimeout(() => {
        dismissNotification(id);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notif?.messageId, notif?.timestamp]);

  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  if (!notif) return null;

  return (
    <Animated.View
      key={notif.messageId || notif.timestamp}
      entering={SlideInUp.duration(400)}
      exiting={SlideOutUp.duration(300)}
      style={[
        styles.container,
        {
          top: insets.top + 10,
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
        animatedStyle,
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.iconBox, { backgroundColor: theme.colors.input }]}>
          <Ionicons
            name="notifications"
            size={24}
            color={theme.colors.activeSecondary}
          />
        </View>
        <View style={styles.textContainer}>
          <Text
            variant="titleSmall"
            style={{ color: theme.colors.text, fontWeight: "bold" }}
          >
            {notif?.data?.title || notif?.notification?.title || "Notification"}
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.text, opacity: 0.8 }}
            numberOfLines={2}
          >
            {notif?.data?.body || notif?.notification?.body}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 9999,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  pill: {
    width: 40,
    height: 4,
    backgroundColor: "rgba(150, 150, 150, 0.3)",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 12,
  },
});
