import { getApp } from "@react-native-firebase/app";
import {
  getMessaging,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";

import "expo-router/entry";

import {
  AndroidNotificationPriority,
  scheduleNotificationAsync,
} from "expo-notifications";

try {
  const messaging = getMessaging(getApp());
  setBackgroundMessageHandler(messaging, async (remoteMessage) => {
    console.log("Message handled in the background!", remoteMessage);

    const title =
      remoteMessage.notification?.title ||
      remoteMessage.data?.title ||
      "New Notification";
    const body =
      remoteMessage.notification?.body ||
      remoteMessage.data?.body ||
      remoteMessage.data?.message ||
      "";

    await scheduleNotificationAsync({
      content: {
        title,
        body,
        data: remoteMessage.data,
        sound: "notification.wav",
        vibrate: [0, 250, 250, 250],
        priority: AndroidNotificationPriority.MAX,
        channelId: "default_channel_v2",
      },
      trigger: null,
    });
  });
} catch (e) {
  console.error("Failed to register background handler", e);
}
