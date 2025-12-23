import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { BackHandler } from "react-native";

const useCloseBottomSheet = () => {
  const [wasBottomSheetOpen, setWasBottomSheetOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (wasBottomSheetOpen) {
          setWasBottomSheetOpen(false);
          return false;
        }

        return false;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [wasBottomSheetOpen])
  );
};

export default useCloseBottomSheet;
