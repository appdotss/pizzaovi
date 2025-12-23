import {
  appSetting,
  DeviceInfo,
  ExtraPageContent,
  languageSetting,
} from "@/types/appSetting";
import { PrinterDevice } from "@/types/common";
import { createAtomWithStorage } from "@/utils";

const defaultAppSetting: appSetting = {};
const defaultExtraPageContent: ExtraPageContent = {};
const defaultLanguage: languageSetting = {};
const defaultDeviceInfo = {
  osName: "",
  osVersion: "",
  modelName: "",
  manufacturer: "",
  Platform: "",
  isPhysicalDevice: false,
};
export const appSettingAtom = createAtomWithStorage<appSetting>(
  "appSetting",
  defaultAppSetting
);
export const appNotificationTokenAtom = createAtomWithStorage<string>(
  "appNotificationToken",
  ""
);
export const appLanguageAtom = createAtomWithStorage<languageSetting>(
  "language",
  defaultLanguage
);
export const extraPageContentAtom = createAtomWithStorage<ExtraPageContent>(
  "extraPageContent",
  defaultExtraPageContent
);
export const deviceInfoAtom = createAtomWithStorage<DeviceInfo>(
  "deviceInfo",
  defaultDeviceInfo
);
export const appTokenAtom = createAtomWithStorage<string>("appToken", "");
export const printerInfoAtom = createAtomWithStorage<PrinterDevice>(
  "printerInfo",
  {
    macAddress: "",
    deviceName: "",
    ipAddress: "",
  }
);
