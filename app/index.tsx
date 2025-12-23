import { getExtraPageContent } from "@/apis/adminApi";
import { appLanguageAtom, appSettingAtom } from "@/atoms/appSetting";
import LoadingScreen from "@/components/common/LoadingScreen";
import ThemedText from "@/components/ThemedText";
import { PUBLIC_ROUTES } from "@/constants/navigation";
import { useAppSettings } from "@/hooks/useAppSettings";
import useBackExit from "@/hooks/useBackExit";
import usePermissions, { openAppSettings } from "@/hooks/usePermissions";
import { roleBasedPath } from "@/hooks/useRoleNavigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { getUser } from "@/utils";
import { spacing } from "@/utils/units";
import { useQuery } from "@tanstack/react-query";
import { Redirect, useRouter } from "expo-router";
import * as Updates from "expo-updates";
import { useAtomValue } from "jotai";
import React, { useMemo, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  TouchableOpacity,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import { Button, useTheme } from "react-native-paper";
import RenderHTML from "react-native-render-html";
import { RFValue } from "react-native-responsive-fontsize";
import { SafeAreaView } from "react-native-safe-area-context";
import { scale } from "react-native-size-matters";

const SCREEN_WIDTH = Dimensions.get("window").width;

const App = () => {
  useAppSettings();
  useBackExit();
  const user = useMemo(() => getUser(), []);
  const isLogin = !!user?.userAccess?.access_token;
  const role = user?.role ?? "user";

  const redirectPath = roleBasedPath()[role]?.success;

  const { granted } = usePermissions();
  const { colors } = useTheme() as Theme;
  const styles = stylesFun(colors);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const appSetting = useAtomValue(appSettingAtom);
  const appLanguage = useAtomValue(appLanguageAtom);
  const scrollViewRef = useRef<ScrollView>(null);
  const {
    data: extraPageContent,
    isLoading: isExtraPageContentLoading,
    error: extraPageContentError,
  } = useQuery({
    queryKey: ["extraPageContent"],
    queryFn: async () => {
      const response = await getExtraPageContent();
      return response.data;
    },
    staleTime: 0,
  });

  const onDotPress = (index: number) => {
    setActiveIndex(index);
    scrollViewRef.current?.scrollTo({
      x: SCREEN_WIDTH * index,
      animated: true,
    });
  };
  const handlePressLogin = () => {
    router.push(PUBLIC_ROUTES.LOGIN);
  };
  const handlePressSignUp = () => {
    if (!appSetting?.signup) {
      return;
    }
    Linking.openURL(appSetting?.signup).catch((err) => {
      ToastAndroid.show("Something went wrong", ToastAndroid.SHORT);
      return;
    });
  };

  if (isLogin && redirectPath) {
    return <Redirect href={redirectPath} />;
  }
  const renderScreen = (screen: {
    title: string;
    content: string;
    image: string;
  }) => (
    <View key={screen.title} style={styles.container}>
      <View style={styles.screen}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: screen.image }}
            width={150}
            height={150}
            style={styles.image}
          />
        </View>
        <View style={styles["flex-1"]}>
          <ThemedText variant="title" style={styles.title}>
            {screen.title}
          </ThemedText>
          <RenderHTML
            contentWidth={width}
            source={{ html: screen.content }}
            tagsStyles={{
              p: {
                color: colors.text,
                fontSize: RFValue(12),
              },
              h1: { color: colors.text },
              strong: { color: colors.text },
            }}
          />
        </View>
      </View>
    </View>
  );
  if (isExtraPageContentLoading) {
    return (
      <LoadingScreen
        isExtraPageContentLoading
        colorScheme={colorScheme as string}
      />
    );
  }
  if (extraPageContentError) {
    return (
      <View style={styles.errorView}>
        <ThemedText variant="title" style={styles.error}>
          Error: {extraPageContentError.message || "Unknown error"}
        </ThemedText>
      </View>
    );
  }
  const dotCount = extraPageContent?.items?.length || 0;
  const onRefresh = async () => {
    await Updates.reloadAsync();
  };
  return (
    <SafeAreaView
      style={[styles["flex-1"], { backgroundColor: colors.background }]}
    >
      {granted ? (
        <>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / SCREEN_WIDTH
              );
              setActiveIndex(index);
            }}
            showsHorizontalScrollIndicator={false}
            style={[styles["flex-1"]]}
          >
            {extraPageContent?.items?.map(renderScreen)}
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity
              onPress={handlePressSignUp}
              style={styles.footerButton}
            >
              <ThemedText
                style={[
                  {
                    color: colors.text,
                    paddingTop: spacing.md,
                    textTransform: "uppercase",
                  },
                ]}
              >
                {appLanguage?.translation?.sign_up ?? "Sign Up"}
              </ThemedText>
            </TouchableOpacity>
            <View
              style={{
                paddingTop: spacing.md,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              {new Array(dotCount).fill(0).map((_, index) => (
                <TouchableOpacity key={index} onPress={() => onDotPress(index)}>
                  <View
                    style={[
                      styles.dot,
                      index === activeIndex
                        ? { backgroundColor: colors.text }
                        : { backgroundColor: colors.disabled },
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={{
                backgroundColor: "transparent",
                paddingVertical: spacing.md,
              }}
              onPress={handlePressLogin}
            >
              <ThemedText
                testID="login-text"
                style={[
                  {
                    color: colors.text,
                    paddingTop: spacing.md,
                    textTransform: "uppercase",
                  },
                ]}
              >
                {appLanguage?.translation?.log_in ?? "Log In"}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
          refreshControl={
            <RefreshControl refreshing={false} onRefresh={onRefresh} />
          }
        >
          <View
            style={[
              styles["flex-1"],
              { alignItems: "center", justifyContent: "center" },
            ]}
          >
            <ThemedText
              variant="title"
              style={[
                {
                  color: colors.text,
                  textAlign: "center",
                  padding: spacing.lg,
                },
              ]}
            >
              Please allow all permissions to continue using the app
            </ThemedText>
            <Button
              onPress={openAppSettings}
              theme={{ colors: { primary: colors.primary } }}
              mode="contained"
              style={{
                marginTop: scale(20),
                borderRadius: common.borderRadius.button,
              }}
            >
              <ThemedText
                variant="caption"
                style={[
                  {
                    color: colors.white,
                    textAlign: "center",
                  },
                ]}
              >
                Allow Permissions
              </ThemedText>
            </Button>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default App;
const stylesFun = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      width: SCREEN_WIDTH,
    },
    screen: {
      flex: 1,
      padding: spacing.lg,
    },
    imageContainer: {
      flex: 2.3,
      alignItems: "center",
      paddingTop: spacing.lg,
    },
    image: {
      marginTop: spacing.xl4,
    },
    "flex-1": {
      flex: 1,
    },
    title: {
      color: colors.text,
      paddingTop: spacing.lg,
    },
    error: {
      color: colors.text,
      textAlign: "center",
    },
    footer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: spacing.md,
    },
    footerButton: {
      backgroundColor: "transparent",
      paddingVertical: spacing.md,
    },
    dot: {
      width: 5,
      height: 5,
      borderRadius: 3,
      marginHorizontal: spacing.xxs,
    },
    errorView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
  });
