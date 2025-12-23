import { useCallback } from "react";
import { Platform, ToastAndroid } from "react-native";
import Toast from "react-native-toast-message";

type ToastType = "success" | "error" | "info";

const usePlatformToast = () => {
  const showToast = useCallback(
    (message: string, type: ToastType = "success") => {
      if (Platform.OS === "android") {
        ToastAndroid.show(message, ToastAndroid.SHORT);
      } else {
        Toast.show({
          type,
          text1: message,
          position: "bottom",
        });
      }
    },
    []
  );

  return showToast;
};

export default usePlatformToast;
