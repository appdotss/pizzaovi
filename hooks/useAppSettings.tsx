import { getAppLanguage, getAppSettings } from "@/apis/adminApi";
import { appLanguageAtom, appSettingAtom } from "@/atoms/appSetting";
import { useQuery } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import { useAtomValue, useSetAtom } from "jotai";
import { useEffect } from "react";

import { userAtom } from "@/atoms/userAtom";
import {
  EBGaramond_400Regular,
  EBGaramond_500Medium,
  EBGaramond_600SemiBold,
  EBGaramond_700Bold,
  EBGaramond_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/eb-garamond";
import {
  QuattrocentoSans_400Regular,
  QuattrocentoSans_700Bold,
} from "@expo-google-fonts/quattrocento-sans";
import { useDeviceInfo } from "./useDeviceInfo";

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});
export const useAppSettings = () => {
  useDeviceInfo();
  const setAppSettings = useSetAtom(appSettingAtom);
  const setAppLanguage = useSetAtom(appLanguageAtom);
  const user = useAtomValue(userAtom);
  let [loaded] = useFonts({
    EBGaramond_400Regular,
    EBGaramond_700Bold,
    EBGaramond_800ExtraBold,
    EBGaramond_500Medium,
    EBGaramond_600SemiBold,
    QuattrocentoSans_400Regular,
    QuattrocentoSans_700Bold,
  });

  const {
    data,
    isLoading: appSettingsLoading,
    error,
  } = useQuery({
    queryKey: ["appSettings", user?.language_id],
    queryFn: async () => {
      const response = await getAppSettings();
      return response.data;
    },
    staleTime: 0,
  });
  const {
    data: language,
    isLoading: languageLoading,
    error: languageError,
  } = useQuery({
    queryKey: ["settings/language"],
    queryFn: async () => {
      const response = await getAppLanguage({
        acceptLanguage: user?.language_id,
      });
      return response.data;
    },
    enabled: !!user?.language_id,
    staleTime: 0,
  });

  useEffect(() => {
    if (appSettingsLoading || languageLoading || loaded) {
      SplashScreen.hideAsync();
    }
  }, [appSettingsLoading, languageLoading, loaded]);
  useEffect(() => {
    if (data) {
      setAppSettings(data);
    }
  }, [data, setAppSettings]);
  useEffect(() => {
    if (language) {
      setAppLanguage(language);
    }
  }, [language, setAppLanguage]);
  if (error || languageError) {
    return { isLoading: false, error: error || languageError };
  }

  const isLoading = appSettingsLoading || languageLoading;
  return { isLoading };
};
