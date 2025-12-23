import { ADMIN_PATH } from "@/constants/navigation";
import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";
import PrinterOptionCard from "./PrinterOptionCard";

export default function PrinterSelectionEpson() {
  const router = useRouter();

  return (
    <View>
      <PrinterOptionCard
        title="Epson"
        subtitle="(ESC/POS)"
        onPress={() => router.push(ADMIN_PATH.PRINTER_ESPN)}
      />
    </View>
  );
}
