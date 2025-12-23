import { updateProfile } from "@/apis/adminApi";
import EmailIcon from "@/assets/svg/EmailIcon";
import PhoneOutlineIcon from "@/assets/svg/PhoneIcon";
import UserIcon from "@/assets/svg/UserIcon";
import { appLanguageAtom } from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import { CustomInput } from "@/components/common/CustomInput";
import Header from "@/components/common/Header";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import ThemedText from "@/components/ThemedText";
import useErrorFun from "@/hooks/useErrorHandler";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue, useSetAtom } from "jotai";
import React from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";
import { Button, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";

export default function Profile() {
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const appLanguage = useAtomValue(appLanguageAtom);
  const user = useAtomValue(userAtom);
  const translation = appLanguage?.translation || {};
  const setUser = useSetAtom(userAtom);
  const errorHandler = useErrorFun();
  const handleBackPress = () => router.back();
  const {
    mutate: updateProfileMutation,
    isPending: updateProfileLoading,
    isError: updateProfileError,
  } = useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      handleBackPress();
      setUser({
        ...data,
        role: user.role,
      });
    },
    onError: errorHandler,
  });
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      first_name: user?.first_name,
      mobile_number: user?.mobile_number,
      email: user?.email,
    },
  });

  const onSubmit = (data: {
    first_name: string | undefined;
    mobile_number: string | undefined;
    email: string | undefined;
  }) => {
    const { first_name, mobile_number } = data;
    updateProfileMutation({
      first_name,
      mobile_number,
    });
  };
  if (updateProfileError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ThemedText style={{ color: colors.text, fontSize: RFValue(20) }}>
          Something went wrong try to refresh the page
        </ThemedText>
        <Button
          theme={{ colors: { primary: colors.primary } }}
          mode="contained"
          style={{ marginTop: 20, borderRadius: common?.borderRadius.button }}
          onPress={handleSubmit(onSubmit)}
          labelStyle={{ color: colors.white }}
          loading={updateProfileLoading}
          maxFontSizeMultiplier={common.maxFontSizeMultiplier}
        >
          Refresh
        </Button>
      </View>
    );
  }
  return (
    <SafeAreaWrapper>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          title={translation?.profile || "Profile"}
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

        <View style={{ flex: 8, padding: 20 }}>
          <View style={{ flex: 1 }}>
            <CustomInput
              IsIconComponent
              control={control}
              name="first_name"
              rules={{ required: "First name is required" }}
              errors={errors.first_name}
              placeholder={translation?.first_name || "First Name"}
              icon={
                <UserIcon
                  width={common.commonIconSize}
                  height={common.commonIconSize}
                  color={colors.gray}
                />
              }
            />
            <CustomInput
              IsIconComponent
              icon={
                <PhoneOutlineIcon
                  size={common.commonIconSize}
                  color={colors.gray}
                />
              }
              control={control}
              name="mobile_number"
              rules={{ required: "Phone number is required" }}
              keyboardType="phone-pad"
              errors={errors.mobile_number}
              placeholder={translation?.phone_number || "Phone Number"}
            />
            <CustomInput
              IsIconComponent
              icon={
                <EmailIcon size={common.commonIconSize} color={colors.gray} />
              }
              control={control}
              name="email"
              rules={{ required: "Email is required" }}
              errors={errors.email}
              placeholder={translation?.email || "Email"}
            />
          </View>
        </View>

        <View
          style={{
            backgroundColor: colors.background,
            padding: 20,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Button
            disabled={updateProfileLoading || !isDirty}
            onPress={handleSubmit(onSubmit)}
            loading={updateProfileLoading}
            uppercase
            style={{
              backgroundColor: isDirty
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
      </View>
    </SafeAreaWrapper>
  );
}
