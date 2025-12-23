import { appNotificationTokenAtom } from "@/atoms/appSetting";
import {
  inAppNotificationAtom,
  notificationsAtom,
} from "@/atoms/notificationAtom";
import { getApp } from "@react-native-firebase/app";
import {
  AuthorizationStatus,
  FirebaseMessagingTypes,
  getInitialNotification,
  getMessaging,
  getToken,
  onMessage,
  onNotificationOpenedApp,
  requestPermission,
} from "@react-native-firebase/messaging";
import { useQueryClient } from "@tanstack/react-query";
import * as Notifications from "expo-notifications";
import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { Alert, Platform } from "react-native";
import { useNotificationSound } from "./useNotificationSound";

const useFirebaseMessaging = () => {
  const messaging = getMessaging(getApp());
  const queryClient = useQueryClient();
  const setAppNotificationToken = useSetAtom(appNotificationTokenAtom);
  const setNotifications = useSetAtom(notificationsAtom);
  const setInAppNotification = useSetAtom(inAppNotificationAtom);
  const { playCriticalSound } = useNotificationSound();

  useEffect(() => {
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default_channel_v2", {
        name: "Default Channel",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#f95738",
        sound: "notification.wav",
      });
    }
  }, []);

  useEffect(() => {
    async function requestUserPermission() {
      try {
        const authStatus = await requestPermission(messaging);
        const enabled =
          authStatus === AuthorizationStatus.AUTHORIZED ||
          authStatus === AuthorizationStatus.PROVISIONAL;

        if (enabled) {
          const fcmToken = await getToken(messaging);
          if (fcmToken) {
            setAppNotificationToken(fcmToken);
          }
        } else {
          Alert.alert("Permission denied");
        }
      } catch (error) {
        console.log("Error requesting permission:", error);
      }
    }

    const handleInitialNotification = async () => {
      const remoteMessage = await getInitialNotification(messaging);
      if (remoteMessage) {
        console.log("App opened from quit state:", remoteMessage);
      }
    };

    const handleNotificationOpenedApp = onNotificationOpenedApp(
      messaging,
      (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
        console.log("App opened from background state:", remoteMessage);
      }
    );

    const handleForegroundMessage = onMessage(
      messaging,
      async (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
        await playCriticalSound();

        const newNotification = {
          restaurant_id: (remoteMessage.data?.restaurant_id as string) || "",
          other_page: (remoteMessage.data?.other_page as string) || "",
          ...remoteMessage,
          timestamp: Date.now(),
          isRead: false,
        };

        await queryClient.refetchQueries({
          queryKey: ["orders"],
        });

        setNotifications((prev) => [newNotification, ...prev]);
        setInAppNotification(newNotification);
      }
    );

    requestUserPermission();
    handleInitialNotification();

    return () => {
      handleNotificationOpenedApp();
      handleForegroundMessage();
    };
  }, []);
};

export default useFirebaseMessaging;
