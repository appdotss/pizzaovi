import { appLanguageAtom } from "@/atoms/appSetting";
import { useFocusEffect } from "@react-navigation/native";
import { useAtomValue } from "jotai";
import { useCallback, useRef, useMemo } from "react";
import { Alert, BackHandler, Platform } from "react-native";
import usePlatformToast from "./usePlatformToast";

const useBackExit = () => {
  const backPressCount = useRef(0);
  const appLanguage = useAtomValue(appLanguageAtom);

  const translation = useMemo(
    () => appLanguage?.translation || {},
    [appLanguage]
  );

  const showToast = usePlatformToast();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (backPressCount.current === 1) {
          if (Platform.OS === "android") {
            BackHandler.exitApp();
          } else {
            Alert.alert("Exit", "Press Home button to exit the app.");
          }
          return true;
        }

        backPressCount.current = 1;
        showToast(
          translation?.press_back_again_to_exit || "Press back to exit",
          "info"
        );

        setTimeout(() => {
          backPressCount.current = 0;
        }, 2000);

        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => {
        subscription.remove();
      };
    }, [translation, showToast])
  );
};

export default useBackExit;
