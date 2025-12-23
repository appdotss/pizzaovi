import { ADMIN_PATH } from "@/constants/navigation";
import { getEzPrinterStatus } from "@/hooks/printer/ezPrinter";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import PrinterOptionCard from "./PrinterOptionCard";

export default function PrinterSelectionGoodcom() {
  const router = useRouter();
  const [isGoodcomSupported, setIsGoodcomSupported] = useState(false);

  useEffect(() => {
    const checkSupport = async () => {
      const supported = await getEzPrinterStatus();
      setIsGoodcomSupported(supported);
    };
    checkSupport();
  }, []);

  if (!isGoodcomSupported) {
    return null;
  }

  return (
    <View>
      <PrinterOptionCard
        title="Goodcom"
        subtitle="(Internal Printer)"
        onPress={() => router.push(ADMIN_PATH.PRINTER_GOODCOM)}
      />
    </View>
  );
}
