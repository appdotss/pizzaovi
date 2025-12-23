import { appLanguageAtom, printerInfoAtom } from "@/atoms/appSetting";
import Header from "@/components/common/Header";
import PrinterInfoCard from "@/components/common/PrinterInfoCard";
import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import { validatePrinterStatus } from "@/hooks/printer/epsonStatusValidator";
import { useRefreshControlProps } from "@/hooks/useRefreshControlProps";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { PrinterDevice } from "@/types/common";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LegendList } from "@legendapp/list";
import { useRouter } from "expo-router";
import { useAtom, useAtomValue } from "jotai";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, Image, RefreshControl, View } from "react-native";
import {
  Printer,
  PrinterConstants,
  usePrintersDiscovery,
} from "react-native-esc-pos-printer";
import { Button, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";

export default function EpsonPrinterDiscovery() {
  const router = useRouter();
  const refreshControlProps = useRefreshControlProps();
  const { colors } = useTheme() as Theme;
  const [printerConnected, setPrinterConnected] = useState(false);
  const [isPrinterConnected, setIsPrinterConnected] = useState(false);
  const appLanguage = useAtomValue(appLanguageAtom);
  const [printerMacAddressAtomValue, setPrinterMacAddressAtom] =
    useAtom(printerInfoAtom);
  const [printerInfo, setPrinterInfo] = useState(printerMacAddressAtomValue);
  const translation = appLanguage?.translation || {};

  const { start, printerError, isDiscovering, printers } =
    usePrintersDiscovery();

  const mappedPrinters: PrinterDevice[] = printers.map(
    ({ deviceType: _, ...rest }) => rest
  );

  const printerInstance = useMemo(
    () =>
      new Printer({
        target: printerInfo?.target!,
        deviceName: printerInfo?.deviceName!,
      }),
    [printerInfo]
  );

  const handleSelectPrinter = (printer: PrinterDevice) => {
    if (printer.macAddress === printerInfo?.macAddress) {
      setPrinterInfo({});
    } else {
      setPrinterInfo({ ...printer, deviceType: "EPSON" });
    }
  };

  const handlePressSavePrinter = async () => {
    setIsPrinterConnected(true);
    try {
      await printerInstance.init();
      const status = await printerInstance.getStatus();

      const { ok, errors } = validatePrinterStatus(status, translation);

      if (!ok) {
        const relevantErrors = errors.filter(
          (e) => e.title !== "Printer Offline"
        );
        const errorsToShow =
          relevantErrors.length > 0 ? relevantErrors : errors;

        const title =
          errorsToShow.length > 1 ? "Printer Error" : errorsToShow[0].title;
        const message = errorsToShow.map((e) => e.message).join("\n");

        Alert.alert(title, message, [
          {
            text: "OK",
            onPress: () => setIsPrinterConnected(false),
          },
        ]);
        return;
      }

      await Printer?.tryToConnectUntil(printerInstance, (status: any) => {
        setPrinterConnected(status.online.statusCode === PrinterConstants.TRUE);
        return status.online.statusCode === PrinterConstants.TRUE;
      });
      await printerInstance.disconnect();
    } catch (e: any) {
      setIsPrinterConnected(false);
      await printerInstance.disconnect();
    }
  };

  useEffect(() => {
    if (printerConnected && printerInfo?.target) {
      setIsPrinterConnected(false);
      setPrinterMacAddressAtom({ ...printerInfo, deviceType: "EPSON" });
      router.back();
    }
  }, [printerConnected, printerInfo]);

  useEffect(() => {
    if (!isDiscovering && printers.length === 0) {
      setIsPrinterConnected(false);
      setPrinterMacAddressAtom({});
    }
  }, [printers, isDiscovering]);

  useEffect(() => {
    start({ timeout: 2000 });
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Printer Setup"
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
          onPress: start,
        }}
        containerStyle={{ backgroundColor: "transparent" }}
      />
      <LoadingIndicator isLoading={isDiscovering} />
      <LegendList
        recycleItems
        data={mappedPrinters}
        keyExtractor={(item, index) => item?.macAddress || index.toString()}
        renderItem={({ item }) => {
          return (
            <PrinterInfoCard
              {...item}
              onChangePrinterSelect={handleSelectPrinter}
              configuredPrinter={printerInfo?.macAddress || ""}
            />
          );
        }}
        onEndReachedThreshold={0.5}
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={start}
            {...refreshControlProps}
          />
        }
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        extraData={printerMacAddressAtomValue?.macAddress}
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
                  {printerError?.message === "Permission error"
                    ? translation?.bluetooth_required ||
                      "Bluetooth permission required"
                    : printerError?.message}
                </ThemedText>
              </View>
            ) : (
              <View
                style={{
                  flex: 1,
                  // justifyContent: "center",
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
          <Button
            onPress={handlePressSavePrinter}
            disabled={isPrinterConnected || !printerInfo?.macAddress}
            loading={isPrinterConnected}
            uppercase
            style={{
              backgroundColor:
                !isPrinterConnected && printerInfo?.macAddress
                  ? colors.primary
                  : colors.surfaceDisabled,
              padding: s(1),
              borderRadius: common?.borderRadius.button,
              width: "100%",
            }}
            labelStyle={{
              textAlign: "center",
              lineHeight: RFValue(20),
              fontSize: RFValue(12.5),
              fontFamily: "QuattrocentoSans_700Bold",
              paddingVertical: s(2),
              color: colors.white,
            }}
          >
            {translation?.save}
          </Button>
        </View>
      )}
    </View>
  );
}
