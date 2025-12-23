import { appLanguageAtom, printerInfoAtom } from "@/atoms/appSetting";
import Header from "@/components/common/Header";
import ThemedButton from "@/components/common/ThemedButton";
import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import { printOrderEzPrinter } from "@/hooks/printer/ezPrinter";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { printerLogger } from "@/utils/printerLogger";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect, useRouter } from "expo-router";
import { useAtomValue, useSetAtom } from "jotai";
import React, { useCallback, useState } from "react";
import { Alert, Image, ScrollView, View } from "react-native";
import EzPrinter from "react-native-expo-ezprinter";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";

export default function GoodcomPrinterSetup() {
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const [isChecking, setIsChecking] = useState(true);
  const [isSupported, setIsSupported] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const appLanguage = useAtomValue(appLanguageAtom);
  const setPrinterInfo = useSetAtom(printerInfoAtom);
  const translation = appLanguage?.translation || {};

  useFocusEffect(
    useCallback(() => {
      checkSupport();
      setLogs(printerLogger.getLogs());
      const unsubscribe = printerLogger.subscribe((newLogs) => {
        setLogs([...newLogs]);
      });
      return unsubscribe;
    }, [])
  );

  const checkSupport = async () => {
    setIsChecking(true);
    try {
      printerLogger.log("Initializing Goodcom setup...");
      const support = await EzPrinter.isDeviceSupport();
      printerLogger.log(`Device support check: ${support}`);
      setIsSupported(support === "true");
    } catch (error: any) {
      printerLogger.log(`Support check error: ${error.message}`);
      console.log("Goodcom support check error", error);
      setIsSupported(false);
    } finally {
      setIsChecking(false);
    }
  };

  const handleTestPrint = async () => {
    try {
      printerLogger.log("Starting test print...");
      await printOrderEzPrinter(
        {
          order_no: "TEST-001",
          order_date: new Date().toLocaleString(),
          restaurant_name: "Test Kitchen",
          currency_code: "USD",
          total: "123.45",
          sub_total: "100.00",
          payment_status: "PAID",
          payment_type: "CASH",
          user_name: "Test User",
        },
        translation,
        [
          { quantity: 1, name: "Pizza", price: "50.00" },
          { quantity: 2, name: "Cola", price: "25.00" },
        ]
      );
      Alert.alert("Success", "Test print sent");
    } catch (e: any) {
      Alert.alert("Error", "Test print failed");
      printerLogger.log(`Test print failed: ${e.message}`);
    }
  };

  const handleSavePrinter = () => {
    setPrinterInfo({
      deviceName: "Goodcom Internal Printer",
      deviceType: "GOODCOM",
      target: "internal",
    });
    Alert.alert("Success", "Goodcom printer configured successfully", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Goodcom Printer Setup"
        titlePosition="center"
        leftIcon={{
          icon: (
            <Ionicons
              name="chevron-back"
              size={common.headerIconSize}
              color={colors.navGray}
            />
          ),
          onPress: () => router.back(),
        }}
        containerStyle={{ backgroundColor: "transparent" }}
      />
      <LoadingIndicator isLoading={isChecking} />

      <View style={{ flex: 1, alignItems: "center", padding: 20 }}>
        <Image
          source={require("@/assets/images/icons/printer_icon.png")}
          style={{ width: s(250), height: s(250), marginTop: s(45) }}
          resizeMode="contain"
        />

        {!isChecking && (
          <>
            {isSupported ? (
              <View
                style={{
                  alignItems: "center",
                  marginTop: s(40),
                  width: "100%",
                }}
              >
                <ThemedText
                  style={{
                    color: colors.text,
                    fontSize: RFValue(18),
                    textAlign: "center",
                    marginBottom: 20,
                  }}
                >
                  This device supports Goodcom internal printer.
                </ThemedText>

                <ThemedButton
                  onPress={handleSavePrinter}
                  uppercase
                  variant="primary"
                  isFlexible={false}
                  fullWidth
                  style={{ width: s(300), marginBottom: 20 }}
                >
                  {translation?.save || "Use This Printer"}
                </ThemedButton>

                <ThemedButton
                  onPress={handleTestPrint}
                  uppercase
                  variant="secondary"
                  isFlexible={false}
                  fullWidth
                  style={{ width: s(300), marginBottom: 20 }}
                >
                  Test Print
                </ThemedButton>
              </View>
            ) : (
              <View style={{ alignItems: "center", marginTop: s(40) }}>
                <ThemedText
                  style={{
                    color: colors.error,
                    fontSize: RFValue(18),
                    textAlign: "center",
                  }}
                >
                  Goodcom printer not detected on this device.
                </ThemedText>
                <ThemedText
                  style={{
                    color: colors.gray,
                    fontSize: RFValue(14),
                    textAlign: "center",
                    marginTop: 10,
                  }}
                >
                  This integration is only for Goodcom Android POS devices with
                  built-in printers.
                </ThemedText>
              </View>
            )}

            <View style={{ width: "100%", padding: 10, marginTop: 20 }}>
              <ThemedText style={{ marginBottom: 10, fontWeight: "bold" }}>
                Debug Logs:
              </ThemedText>
              <View
                style={{
                  backgroundColor: "#1e1e1e",
                  padding: 10,
                  borderRadius: 8,
                  height: 200,
                  width: "100%",
                }}
              >
                <ScrollView nestedScrollEnabled>
                  {logs.length === 0 ? (
                    <ThemedText style={{ color: "#666", fontSize: 12 }}>
                      No logs yet...
                    </ThemedText>
                  ) : (
                    logs.map((log, index) => (
                      <ThemedText
                        key={index}
                        style={{
                          color: "#00ff00",
                          fontSize: 12,
                          fontFamily: "monospace",
                        }}
                      >
                        {log}
                      </ThemedText>
                    ))
                  )}
                </ScrollView>
              </View>
              <ThemedButton
                onPress={() => printerLogger.clear()}
                uppercase
                variant="text"
                isFlexible={false}
                fullWidth
                style={{ marginTop: 10 }}
              >
                Clear Logs
              </ThemedButton>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
