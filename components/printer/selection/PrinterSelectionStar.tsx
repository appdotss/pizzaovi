import { ADMIN_PATH } from "@/constants/navigation";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import { Platform, View } from "react-native";
import PrinterOptionCard from "./PrinterOptionCard";

const STAR_PRINTER_MIN_SDK_VERSION = 29;

export default function PrinterSelectionStar() {
  const router = useRouter();

  const isStarPrinterSupported = useMemo(() => {
    if (Platform.OS !== "android") return true;
    const sdkVersion =
      typeof Platform.Version === "number"
        ? Platform.Version
        : parseInt(Platform.Version, 10);
    return sdkVersion >= STAR_PRINTER_MIN_SDK_VERSION;
  }, []);

  const handleStarPress = () => {
    if (isStarPrinterSupported) {
      router.push(ADMIN_PATH.PRINTER_STAR);
    }
  };

  return (
    <View>
      <PrinterOptionCard
        title="Star Micronics"
        subtitle="(StarPRNT)"
        onPress={handleStarPress}
        disabled={!isStarPrinterSupported}
        isSupported={isStarPrinterSupported}
        warningMessage={
          !isStarPrinterSupported
            ? "Star printer requires Android 10 or higher"
            : undefined
        }
      />
    </View>
  );
}
