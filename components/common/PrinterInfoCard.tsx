import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { PrinterDevice } from "@/types/common";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import BouncyCheckbox, {
  BouncyCheckboxHandle,
} from "react-native-bouncy-checkbox";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";
import ThemedText from "../ThemedText";
interface PrinterInfoCardProps extends PrinterDevice {
  onChangePrinterSelect: ({
    macAddress,
    deviceName,
    ipAddress,
  }: PrinterDevice) => void;
  configuredPrinter?: string;
}

export default function PrinterInfoCard({
  deviceName,
  macAddress,
  onChangePrinterSelect,
  configuredPrinter,
  ipAddress,
  target,
}: PrinterInfoCardProps) {
  const theme = useTheme() as Theme;
  const { colors } = theme;
  const styles = stylesCss(theme);
  const bouncyCheckboxRef = useRef<BouncyCheckboxHandle | null>(null);
  const handlePressTab = () => {
    if (bouncyCheckboxRef.current) {
      bouncyCheckboxRef.current?.onCheckboxPress();
    }
  };
  return (
    <Pressable
      onPress={handlePressTab}
      disabled={configuredPrinter === macAddress}
      style={{
        opacity: configuredPrinter === macAddress ? 0.5 : 1,
      }}
    >
      <View
        style={{
          backgroundColor: "transparent",
          borderRadius: common.borderRadius.base,
          borderBottomColor: colors.divider,
          borderBottomWidth: 1,
          flexDirection: "row",
          padding: s(3),
        }}
      >
        <View style={{ flex: 0.15 }}>
          <Ionicons name="print" size={24} color={colors.text} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText
            style={{
              color: colors.text,
              fontSize: RFValue(16),
              fontFamily: "EBGaramond_600SemiBold",
            }}
          >
            {deviceName}
          </ThemedText>
          <ThemedText
            style={{
              color: colors.gray,
              fontSize: RFValue(14),
            }}
          >
            {macAddress}
          </ThemedText>
        </View>

        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <View style={styles.container}>
            <View style={styles.checkboxContainer}>
              <BouncyCheckbox
                useBuiltInState
                ref={bouncyCheckboxRef}
                isChecked={configuredPrinter === macAddress}
                size={20}
                fillColor={colors.primary}
                focusable
                disabled={configuredPrinter === macAddress}
                iconStyle={{ borderColor: colors.text }}
                innerIconStyle={{ borderWidth: 2 }}
                onPress={() =>
                  onChangePrinterSelect({
                    macAddress,
                    deviceName,
                    ipAddress,
                    target,
                  })
                }
              />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
const stylesCss = ({ colors }: Theme) =>
  StyleSheet.create({
    checkbox: {
      borderRadius: "50%",
      borderWidth: 2,
      padding: 4,
    },
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    checkboxContainer: {
      flexDirection: "row",
      alignItems: "center",
      width: 20,
      height: 20,
    },
  });
