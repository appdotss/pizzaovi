import { appLanguageAtom, printerInfoAtom } from "@/atoms/appSetting";
import Header from "@/components/common/Header";
import PrinterInfoCard from "@/components/common/PrinterInfoCard";
import ThemedButton from "@/components/common/ThemedButton";
import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import { useRefreshControlProps } from "@/hooks/useRefreshControlProps";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { PrinterDevice } from "@/types/common";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LegendList } from "@legendapp/list";
import { useRouter } from "expo-router";
import { useAtom, useAtomValue } from "jotai";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Image, RefreshControl, View } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";
import {
  InterfaceType,
  StarConnectionSettings,
  StarDeviceDiscoveryManager,
  StarDeviceDiscoveryManagerFactory,
  StarPrinter,
} from "react-native-star-io-fork";

export default function StarPrinterDiscovery() {
  const router = useRouter();
  const refreshControlProps = useRefreshControlProps();
  const { colors } = useTheme() as Theme;
  const appLanguage = useAtomValue(appLanguageAtom);
  const [printerInfoAtomValue, setPrinterInfoAtom] = useAtom(printerInfoAtom);
  const [printerInfo, setPrinterInfo] = useState(printerInfoAtomValue);
  const translation = appLanguage?.translation || {};

  const [isDiscovering, setIsDiscovering] = useState(false);
  const [printers, setPrinters] = useState<PrinterDevice[]>([]);
  const [printerError, setPrinterError] = useState<{ message: string } | null>(
    null
  );
  const [isConnecting, setIsConnecting] = useState(false);
  const [printerConnected, setPrinterConnected] = useState(false);

  const managerRef = useRef<StarDeviceDiscoveryManager | null>(null);

  const startDiscovery = useCallback(async () => {
    setIsDiscovering(true);
    setPrinters([]);
    setPrinterError(null);

    try {
      await managerRef.current?.stopDiscovery();

      const interfaceTypes = [InterfaceType.Lan];

      const manager = await StarDeviceDiscoveryManagerFactory.create(
        interfaceTypes
      );
      managerRef.current = manager;

      manager.discoveryTime = 10000;

      manager.onPrinterFound = async (printer: StarPrinter) => {
        const connectionSettings = printer.connectionSettings;

        const interfaceTypeString = "Lan";

        const newPrinter: PrinterDevice = {
          deviceName: connectionSettings.identifier || "Star Printer",
          macAddress: connectionSettings.identifier,
          ipAddress: connectionSettings.identifier,
          target: connectionSettings.identifier,
          interfaceType: interfaceTypeString,
          deviceType: "STAR",
        };

        setPrinters((prev) => {
          const exists = prev.some(
            (p) => p.macAddress === newPrinter.macAddress
          );
          if (exists) return prev;
          return [...prev, newPrinter];
        });
      };

      manager.onDiscoveryFinished = () => {
        setIsDiscovering(false);
      };

      await manager.startDiscovery();
    } catch (error) {
      const errorStr = String(error);
      let message = errorStr;

      if (
        errorStr.includes("Network unavailable") ||
        errorStr.includes("IllegalDeviceStateError")
      ) {
        message =
          translation?.wifi_required ||
          "Wi-Fi connection is required to discover LAN printers.";
      }

      setPrinterError({ message });
      setIsDiscovering(false);
    }
  }, []);

  const handleSelectPrinter = (printer: PrinterDevice) => {
    setPrinterInfo({ ...printer, deviceType: "STAR" });
  };

  const handlePressSavePrinter = async () => {
    if (!printerInfo?.target) return;

    setIsConnecting(true);

    try {
      const interfaceType = InterfaceType.Lan;

      const settings = new StarConnectionSettings();
      settings.interfaceType = interfaceType;
      settings.identifier = printerInfo.target;

      const printer = new StarPrinter(settings);

      await printer.open();
      await printer.close();

      setPrinterConnected(true);
    } catch (error) {
      setIsConnecting(false);
    }
  };

  useEffect(() => {
    if (printerConnected && printerInfo?.target) {
      setIsConnecting(false);
      setPrinterInfoAtom({ ...printerInfo, deviceType: "STAR" });
      router.back();
    }
  }, [printerConnected, printerInfo]);

  useEffect(() => {
    if (!isDiscovering && printers.length === 0) {
      setIsConnecting(false);
      setPrinterInfoAtom({});
    }
  }, [printers, isDiscovering]);

  useEffect(() => {
    startDiscovery();

    return () => {
      managerRef.current?.stopDiscovery();
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Printer Setup (Star)"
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
        rightIcon={{
          icon: (
            <EvilIcons
              name="refresh"
              size={common.headerIconSize + 4}
              color={colors.navGray}
            />
          ),
          onPress: startDiscovery,
        }}
        containerStyle={{ backgroundColor: "transparent" }}
      />
      <LoadingIndicator isLoading={isDiscovering} />
      <LegendList
        recycleItems
        data={printers}
        keyExtractor={(item, index) => item?.macAddress || index.toString()}
        renderItem={({ item }) => {
          return (
            <PrinterInfoCard
              {...item}
              onChangePrinterSelect={handleSelectPrinter}
              configuredPrinter={printerInfoAtomValue?.macAddress || ""}
            />
          );
        }}
        onEndReachedThreshold={0.5}
        onRefresh={startDiscovery}
        refreshing={false}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={startDiscovery}
            {...refreshControlProps}
          />
        }
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        extraData={printerInfoAtomValue?.macAddress}
        ListEmptyComponent={() => (
          <>
            {printerError?.message ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <ThemedText
                  style={{
                    color: colors.text,
                    fontSize: RFValue(18),
                  }}
                >
                  {printerError?.message}
                </ThemedText>
              </View>
            ) : (
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <Image
                  source={require("@/assets/images/icons/printer_icon.png")}
                  style={{ width: s(300), height: s(300), marginTop: s(45) }}
                  resizeMode="contain"
                />
                <ThemedText
                  style={{
                    color: colors.text,
                    fontSize: RFValue(18),
                    marginTop: s(85),
                  }}
                >
                  {translation?.no_printer_were_found || "No printer found"}
                </ThemedText>
              </View>
            )}
          </>
        )}
      />
      {printers.length > 0 && (
        <View
          style={{
            backgroundColor: colors.background,
            padding: 16,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedButton
            onPress={handlePressSavePrinter}
            disabled={!printerInfo?.macAddress}
            loading={isConnecting}
            uppercase
            variant="primary"
            isFlexible={false}
            fullWidth
          >
            {translation?.save}
          </ThemedButton>
        </View>
      )}
    </View>
  );
}
