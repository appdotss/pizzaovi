import { printerInfoAtom } from "@/atoms/appSetting";
import { useAtom } from "jotai";
import React, { useEffect, useMemo } from "react";
import { Printer } from "react-native-esc-pos-printer";

type Props = {
  children: React.ReactNode;
};

export const PrinterWrapper: React.FC<Props> = ({ children }) => {
  const [printerInfo, setPrinterInfo] = useAtom(printerInfoAtom);

  const printerInstance = useMemo(() => {
    if (
      !printerInfo?.target ||
      !printerInfo?.deviceName ||
      printerInfo.deviceType !== "EPSON"
    )
      return null;

    return new Printer({
      target: printerInfo.target,
      deviceName: printerInfo.deviceName,
    });
  }, [printerInfo]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const checkConnection = async () => {
      if (printerInfo?.deviceType === "GOODCOM") {
        return;
      }

      if (printerInstance) {
        try {
          await printerInstance.connect();
        } catch (err) {
          console.log("Epson connect error on startup:", err);
        }
        return;
      }

      if (printerInfo?.deviceType === "STAR") {
        return;
      }

      if (!printerInfo?.target) {
        timeoutId = setTimeout(async () => {
          try {
            const { getEzPrinterStatus } = require("@/hooks/printer/ezPrinter");
            const isSupported = await getEzPrinterStatus();

            if (isSupported) {
              setPrinterInfo({
                deviceName: "Goodcom Internal Printer",
                deviceType: "GOODCOM",
                target: "internal",
              });
            }
          } catch (e) {}
        }, 2000);
      }
    };

    checkConnection();

    return () => {
      printerInstance?.disconnect();
      clearTimeout(timeoutId);
    };
  }, [printerInstance, printerInfo, setPrinterInfo]);

  return <>{children}</>;
};
