import { getAppLanguage, login } from "@/apis/adminApi";
import EmailIcon from "@/assets/svg/EmailIcon";
import LockedIcon from "@/assets/svg/LockedIcon";
import {
  appLanguageAtom,
  appNotificationTokenAtom,
  appSettingAtom,
} from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import LoadingIndicator from "@/components/LoadingIndicator";
import ThemedText from "@/components/ThemedText";
import useBackExit from "@/hooks/useBackExit";
import usePlatformToast from "@/hooks/usePlatformToast";
import { roleBasedPath } from "@/hooks/useRoleNavigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { Role } from "@/types/user";
import { getDeviceType } from "@/utils";
import { storage } from "@/utils/mmkv";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue, useSetAtom } from "jotai";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Button, TextInput, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { moderateScale, s, scale, vs } from "react-native-size-matters";
import * as z from "zod";

export default function LoginScreen() {
  const roleBasedPaths = roleBasedPath();
  const queryClient = useQueryClient();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const appLanguage = useAtomValue(appLanguageAtom);
  const setAppLanguage = useSetAtom(appLanguageAtom);
  const appNotificationToken = useAtomValue(appNotificationTokenAtom);
  const setUser = useSetAtom(userAtom);
  const appSetting = useAtomValue(appSettingAtom);
  const deviceType = getDeviceType(appSetting?.device_type || {});
  const logo =
    colorScheme === "light"
      ? appSetting?.dark_logo || ""
      : appSetting?.light_logo || "";
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const showToast = usePlatformToast();
  useBackExit();
  const validationSchema = z.object({
    email: z.email().min(1, {
      message:
        appLanguage?.translation?.emailerror ||
        "Please enter a valid email address",
    }),
    password: z.string().min(1, {
      message:
        appLanguage?.translation?.password_can_not_be_empty ||
        "Please enter your password",
    }),
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const saveMutation = useMutation({
    mutationFn: login,
    onSuccess: async ({ data }) => {
      if (data) {
        Keyboard.dismiss();
        queryClient.clear();
        setUser(data);
        storage.set("authToken", data.userAccess?.access_token || "");

        if (data.language_id) {
          try {
            const languageResponse = await getAppLanguage({
              acceptLanguage: data.language_id,
            });
            if (languageResponse.data) {
              setAppLanguage(languageResponse.data);
            }
          } catch (error) {}
        }

        const userRole = data.role as Role;
        const path = roleBasedPaths[userRole]?.["success"];
        if (path) {
          router.push(path);
        }
      } else {
        return;
      }
    },
    onError: (error: any) => {
      const fields: { [key: string]: string }[] = error?.response?.data;
      if (fields) {
        fields.forEach((field) => {
          setError(field?.field as "email" | "password", {
            message: field.message,
            type: "custom",
          });
        });
      }
    },
  });

  const onSubmit = (data: any) => {
    saveMutation.mutate({
      email: data.email,
      password: data.password,
      device_type: deviceType,
      device_token: appNotificationToken,
      login_type: "1",
    });
  };
  const handlePressSignUp = () => {
    if (!appSetting?.signup) {
      return;
    }
    Linking.openURL(appSetting?.signup).catch((err) => {
      showToast("Something went wrong", "error");
      return;
    });
  };
  const handlePressForgot = () => {
    if (!appSetting?.forgot_password) {
      return;
    }
    try {
      Linking.openURL(appSetting?.forgot_password).catch((err) => {
        showToast("Something went wrong", "error");
        return;
      });
    } catch (err) {
      showToast("Something went wrong", "error");
    }

    Linking.openURL(appSetting?.forgot_password).catch((err) => {
      showToast("Something went wrong", "error");
      return;
    });
  };

  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingHorizontal: scale(15),
        }}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        >
          <View
            style={{
              flex: 2,
              padding: moderateScale(15),
              alignItems: "center",
            }}
          >
            <View style={{ paddingTop: moderateScale(40) }}>
              <Image
                source={{
                  uri: logo,
                }}
                resizeMode="contain"
                style={{
                  maxWidth: moderateScale(250),
                  width: "100%",
                  aspectRatio: 2 / 1,
                }}
              />
            </View>
            <ThemedText
              maxFontSizeMultiplier={1.2}
              style={[
                {
                  color: colors.text,
                  textAlign: "center",
                },
              ]}
            >
              {appLanguage?.translation
                ?.restaurant_partner_manage_your_orders_in_one_place || ""}
            </ThemedText>
          </View>

          <View style={{ flex: 8 }}>
            <View>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={{ marginBottom: vs(20) }}>
                    <TextInput
                      theme={{
                        colors: {
                          primary: colors.primary,
                          text: colors.text,
                        },
                      }}
                      testID="email-input"
                      placeholder={appLanguage?.translation?.email || "Email"}
                      placeholderTextColor={colors.gray}
                      keyboardType="email-address"
                      activeOutlineColor={colors.secondary}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      left={
                        <TextInput.Icon
                          icon={() => (
                            <EmailIcon color={colors.gray} size={RFValue(15)} />
                          )}
                        />
                      }
                      mode="outlined"
                      style={{
                        backgroundColor: colors.card,
                        color: colors.gray,
                        height: vs(45),
                        fontSize: RFValue(12),
                      }}
                      outlineStyle={{
                        borderRadius: common?.borderRadius.input,
                        borderWidth: 1,
                        borderColor: colors.border,
                      }}
                    />
                    {errors.email && (
                      <ThemedText
                        variant="caption"
                        style={{ color: colors.error }}
                      >
                        {errors.email.message}
                      </ThemedText>
                    )}
                  </View>
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={{ marginBottom: vs(2) }}>
                    <TextInput
                      testID="password-input"
                      placeholderTextColor={colors.gray}
                      theme={{
                        colors: {
                          primary: colors.primary,
                          text: colors.gray,
                        },
                      }}
                      placeholder={
                        appLanguage?.translation?.password || "Password"
                      }
                      activeOutlineColor={colors.secondary}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      mode="outlined"
                      secureTextEntry={!isPasswordVisible}
                      left={
                        <TextInput.Icon
                          icon={() => (
                            <LockedIcon
                              color={colors.gray}
                              size={RFValue(15)}
                            />
                          )}
                          color={colors.gray}
                        />
                      }
                      right={
                        <TextInput.Icon
                          icon={isPasswordVisible ? "eye-off" : "eye"}
                          onPress={() => setPasswordVisible(!isPasswordVisible)}
                          forceTextInputFocus={false}
                          color={colors.gray}
                          size={RFValue(15)}
                        />
                      }
                      style={{
                        backgroundColor: colors.card,
                        color: colors.gray,
                        height: vs(45),
                        fontSize: RFValue(12),
                      }}
                      outlineStyle={{
                        borderRadius: common?.borderRadius.input,
                        borderWidth: 1,
                        borderColor: colors.border,
                      }}
                    />
                    {errors.password && (
                      <ThemedText
                        variant="caption"
                        style={{ color: colors.error }}
                      >
                        {errors.password.message}
                      </ThemedText>
                    )}
                  </View>
                )}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  marginVertical: vs(10),
                }}
              >
                <TouchableOpacity onPress={handlePressForgot}>
                  <ThemedText
                    style={{
                      color: colors.text,
                      fontSize: RFValue(12),
                      textDecorationLine: "underline",
                    }}
                  >
                    {appLanguage?.translation?.forgot_password ||
                      "Forgot Password?"}
                  </ThemedText>
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: vs(25) }}>
                <Button
                  testID="login-btn"
                  theme={{ colors: { primary: colors.primary } }}
                  onPress={handleSubmit(onSubmit)}
                  style={{
                    backgroundColor: colors.primary,
                    borderRadius: common?.borderRadius.button,
                  }}
                  labelStyle={{
                    padding: s(6),
                    color: colors.white,
                    fontSize: RFValue(12),
                    fontFamily: "EBGaramond_600SemiBold",
                    textTransform: "uppercase",
                    width: "100%",
                  }}
                  maxFontSizeMultiplier={1}
                >
                  {appLanguage?.translation?.log_in || "Log In"}
                </Button>
              </View>
            </View>

            <View
              style={{ marginTop: "auto", padding: s(5), marginBottom: s(5) }}
            >
              <ThemedText style={{ color: colors.text, textAlign: "center" }}>
                {appLanguage?.translation?.not_signed_up_yet ||
                  "Not signed up yet?"}
              </ThemedText>
              <TouchableOpacity onPress={handlePressSignUp}>
                <ThemedText
                  variant="caption"
                  style={{
                    color: colors.primary,
                    textAlign: "center",
                    marginTop: vs(4),
                  }}
                >
                  {appLanguage?.translation
                    ?.get_your_restaurant_started_for_free ||
                    "Get your restaurant started for free"}
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <LoadingIndicator
        testID="loading-indicator"
        isLoading={saveMutation.isPending}
      />
    </SafeAreaWrapper>
  );
}
