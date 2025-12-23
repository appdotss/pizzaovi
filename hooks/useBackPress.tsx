import { useFocusEffect } from "@react-navigation/native";
import { RelativePathString, useRouter } from "expo-router";
import { useCallback } from "react";
import { BackHandler } from "react-native";

const useBackPress = (redirectPath: RelativePathString) => {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (redirectPath) {
          router.navigate(redirectPath);
        }
        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [router, redirectPath])
  );
};

export default useBackPress;
