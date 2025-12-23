import { createMMKV } from "react-native-mmkv";

export const storage = createMMKV();
export const clearStorage = (keys: string[] = []) => {
  const keysToKeep = [
    "deviceInfo",
    "appNotificationToken",
    "appSetting",
    ...keys,
  ];
  const allKeys = storage.getAllKeys();

  allKeys.forEach((key) => {
    if (!keysToKeep.includes(key)) {
      storage.remove(key);
    }
  });
};
