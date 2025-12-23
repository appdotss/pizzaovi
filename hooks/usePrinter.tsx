import { translation } from "@/types/appSetting";
import { useMemo, useState } from "react";
import { Alert } from "react-native";
import { Printer } from "react-native-esc-pos-printer";
import { StarPrinter } from "react-native-star-io-fork";

import {
  createEpsonPrinter,
  disconnectEpsonPrinter,
  getEpsonPrinterStatus,
  printOrderEpson,
} from "./printer/epsonPrinter";

import { PrinterDevice, PrinterType } from "@/types/common";
import { getEzPrinterStatus, printOrderEzPrinter } from "./printer/ezPrinter";
import {
  createStarPrinter,
  getStarPrinterStatus,
  printOrderStar,
} from "./printer/starPrinter";

export const usePrinter = (printerInfo: PrinterDevice) => {
  const [isPrinting, setIsPrinting] = useState(false);

  const printerType: PrinterType = printerInfo?.deviceType as PrinterType;
  const isStarPrinter = printerType === "STAR";
  const isGoodcomPrinter = printerType === "GOODCOM";
  const isEpsonPrinter =
    printerType === "EPSON" || (!printerType && printerInfo?.target);

  const printerInstance = useMemo(() => {
    if (!printerInfo?.target) return null;

    if (isStarPrinter) {
      return createStarPrinter(printerInfo);
    }

    if (isGoodcomPrinter) {
      return null;
    }

    return createEpsonPrinter(printerInfo);
  }, [printerInfo, isStarPrinter, isGoodcomPrinter]);

  const getPrinterStatus = async (
    translation: translation
  ): Promise<boolean> => {
    if (!printerInstance && !isGoodcomPrinter) return false;

    if (isStarPrinter) {
      return getStarPrinterStatus(printerInstance as StarPrinter, translation);
    }

    if (isGoodcomPrinter) {
      return getEzPrinterStatus();
    }

    return getEpsonPrinterStatus(printerInstance as Printer, translation);
  };

  const printOrder = async (
    orderData: any,
    translation: translation,
    products: any
  ) => {
    if (!printerInstance && !isGoodcomPrinter) return false;

    const isReady = await getPrinterStatus(translation);
    if (!isReady) return false;

    setIsPrinting(true);

    try {
      if (isStarPrinter) {
        await printOrderStar(
          printerInstance as StarPrinter,
          orderData,
          translation,
          products,
          printerInfo.interfaceType || "Lan"
        );
        return;
      }

      if (isGoodcomPrinter) {
        await printOrderEzPrinter(orderData, translation, products);
        return;
      }

      await printOrderEpson(
        printerInstance as Printer,
        orderData,
        translation,
        products
      );
    } catch (error: any) {
      Alert.alert(
        "Print Error",
        error.message || "An error occurred while printing.",
        [{ text: "OK" }]
      );

      if (isEpsonPrinter && printerInstance) {
        await disconnectEpsonPrinter(printerInstance as Printer);
      }
    } finally {
      setIsPrinting(false);
    }
  };

  return {
    printOrder,
    isConnected: !!printerInfo?.target || isGoodcomPrinter,
    isPrinting,
  };
};
