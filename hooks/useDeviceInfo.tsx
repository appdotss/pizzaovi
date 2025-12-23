import { deviceInfoAtom } from "@/atoms/appSetting";
import * as Device from "expo-device";
import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { Platform } from "react-native";

export function useDeviceInfo() {
  const setDeviceInfo = useSetAtom(deviceInfoAtom);
  useEffect(() => {
    const fetchDeviceInfo = async () => {
      setDeviceInfo({
        osName: Device.osName ?? "",
        osVersion: Device.osVersion ?? "",
        modelName: Device.modelName ?? "",
        manufacturer: Device.manufacturer ?? "",
        isPhysicalDevice: Device.isDevice ?? false,
        Platform: Platform.OS ?? "",
      });
    };

    fetchDeviceInfo();
  }, []);
}
