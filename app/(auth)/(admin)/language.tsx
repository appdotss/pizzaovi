import { getAppLanguage, updateProfile } from "@/apis/adminApi";
import { appLanguageAtom, appSettingAtom } from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import Header from "@/components/common/Header";
import LanguageCard from "@/components/common/LanguageCard";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import ThemedButton from "@/components/common/ThemedButton";
import useErrorFun from "@/hooks/useErrorHandler";
import { useRoleNavigation } from "@/hooks/useRoleNavigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LegendList } from "@legendapp/list";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import React, { useCallback, useState } from "react";
import { View } from "react-native";
import { useTheme } from "react-native-paper";

export default function Language() {
  const setAppLanguage = useSetAtom(appLanguageAtom);
  const [user, setUser] = useAtom(userAtom);
  const [selectedLanguage, setSelectedLanguage] = useState<string | undefined>(
    user?.language_id
  );
  const appLanguage = useAtomValue(appLanguageAtom);
  const appSetting = useAtomValue(appSettingAtom);
  const translation = appLanguage?.translation || {};
  const { colors } = useTheme() as Theme;
  const queryClient = useQueryClient();
  const { navigateByRole } = useRoleNavigation();
  const handleBackPress = () => navigateByRole("settings");
  const errorHandler = useErrorFun();

  const onChangeRestaurantSelect = useCallback((id: string) => {
    setSelectedLanguage((prevConfiguredRestaurants: string | undefined) => {
      if (prevConfiguredRestaurants === id) {
        return undefined;
      }
      return id;
    });
  }, []);

  const { mutate: updateProfileMutation, isPending: updateProfileLoading } =
    useMutation({
      mutationFn: updateProfile,
      onSuccess: async (data) => {
        try {
          const response = await getAppLanguage({
            acceptLanguage: selectedLanguage,
          });
          setAppLanguage(response.data);
        } catch (err) {
          errorHandler(err);
        }
        setUser({
          ...data,
          role: user.role,
        });
        queryClient.invalidateQueries({
          queryKey: ["appSettings", "settings/language"],
        });
        handleBackPress();
      },
      onError: errorHandler,
    });
  const handlePressSave = () => {
    updateProfileMutation({
      language_id: selectedLanguage,
    });
  };

  return (
    <SafeAreaWrapper>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          title={translation?.language || "Language"}
          leftIcon={{
            icon: (
              <Ionicons
                name="chevron-back"
                size={common.headerIconSize}
                color={colors.navGray}
              />
            ),
            onPress: handleBackPress,
          }}
          titleStyle={{ color: colors.text }}
          subtitleStyle={{ color: colors.gray }}
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />
        <LegendList
          data={appSetting?.languages || []}
          keyExtractor={(item) => item.language_id}
          renderItem={({ item }) => {
            return (
              <LanguageCard
                {...item}
                configuredLanguages={selectedLanguage}
                onChangeLanguageSelect={onChangeRestaurantSelect}
              />
            );
          }}
          onEndReachedThreshold={0.5}
          contentContainerStyle={{
            paddingBottom: 16,
            paddingHorizontal: 16,
            paddingVertical: 16,
          }}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          extraData={selectedLanguage}
          recycleItems
        />
        <View
          style={{
            backgroundColor: colors.background,
            paddingVertical: 16,
            paddingHorizontal: 16,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedButton
            onPress={handlePressSave}
            loading={updateProfileLoading}
            disabled={updateProfileLoading || !selectedLanguage}
            uppercase
            variant="primary"
            isFlexible={false}
            fullWidth
            style={{
              backgroundColor:
                updateProfileLoading || !selectedLanguage
                  ? colors.surfaceDisabled
                  : colors.primary,
            }}
          >
            {translation?.save}
          </ThemedButton>
        </View>
      </View>
    </SafeAreaWrapper>
  );
}
