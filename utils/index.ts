import { User } from "@/types/user";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { atomWithStorage } from "jotai/utils";
import { Platform } from "react-native";
import { storage } from "./mmkv";
dayjs.extend(duration);

export const createAtomWithStorage = <T>(key: string, defaultValue: T) => {
  return atomWithStorage<T>(key, defaultValue, {
    getItem: (key) => {
      const value = storage.getString(key);
      return value ? JSON.parse(value) : null;
    },
    setItem: (key, value) => {
      storage.set(key, JSON.stringify(value));
    },
    removeItem: (key) => {
      storage.remove(key);
    },
  });
};
export const getDeviceType = (device_type: Record<string, string>) => {
  const currentPlatform = Platform.OS.toLowerCase();

  for (const [key, value] of Object.entries(device_type)) {
    if (value.toLowerCase() === currentPlatform) {
      return key;
    }
  }

  return "3";
};
export const getAccessToken = () => {
  // const user = storage.getString("user");
  // if (user) {
  //   const userData = JSON.parse(user);
  //   return userData.userAccess?.access_token;
  // }
  return null;
};
export function formatPrice(
  price: number | null | undefined,
  currencyCode: string | null | undefined
): string {
  if (price == null || currencyCode == null) {
    return "";
  }

  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currencyCode,
  }).format(price);
}
export function formatPriceWithoutCurrency(price: number) {
  return new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}
export const getUser = (): User | null => {
  const user = storage.getString("user");
  if (user) {
    try {
      const userData = JSON.parse(user);
      return userData;
    } catch (error) {
      console.error("Error parsing user data:", error);
      return null;
    }
  }
  return null;
};

export function formatMinutes(minutes: number) {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = dayjs.duration(minutes, "minutes").asHours();
  return `${hours} hr`;
}

export function formatSecondsToDigital(sec: number) {
  if (sec < 0) sec = 0;

  const hr = Math.floor(sec / 3600);
  const min = Math.floor((sec % 3600) / 60);
  const s = sec % 60;

  const pad = (n: number) => String(n).padStart(2, "0");

  return `${pad(hr)}:${pad(min)}:${pad(s)}`;
}
