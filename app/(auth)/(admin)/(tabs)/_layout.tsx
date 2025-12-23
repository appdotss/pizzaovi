import HouseIcon from "@/assets/svg/HouseIcon";
import OrderIcon from "@/assets/svg/OrderIcon";
import { appLanguageAtom } from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import IconSizeContainer from "@/components/common/IconSizeContainer";
import TabLabel from "@/components/common/TabLabel";
import { HapticTab } from "@/components/HapticTab";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { TabIconSize } from "@/constants";
import { PUBLIC_ROUTES } from "@/constants/navigation";
import { Theme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React, { useEffect } from "react";
import { Platform, View } from "react-native";
import { useTheme } from "react-native-paper";

export default function TabLayout() {
  const user = useAtomValue(userAtom);
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const { translation = {} } = useAtomValue(appLanguageAtom);

  useEffect(() => {
    if (!user?.userAccess?.access_token) {
      router.replace(PUBLIC_ROUTES.LOGIN);
    }
  }, [user, router]);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.tabbar,
        overflow: "hidden",
      }}
    >
      <Tabs
        backBehavior="history"
        screenOptions={{
          tabBarActiveTintColor: colors.text,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          sceneStyle: {
            backgroundColor: colors.background,
          },
          tabBarStyle: Platform.select({
            ios: {
              position: "absolute",
              borderTopLeftRadius: 15,
              borderTopRightRadius: 15,
              borderTopWidth: 0.5,
              borderLeftWidth: 0.5,
              borderRightWidth: 0.5,
              borderColor: colors.gray,
            },
            default: {
              backgroundColor: colors.tabbar,
              marginBottom: 5,
              borderBottomColor: "transparent",
              borderBottomWidth: 0,
              shadowColor: "rgba(0, 0, 0, 1)",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.25,
              shadowRadius: 8,
              alignItems: "center",
              elevation: 0,
              borderTopLeftRadius: 15,
              borderTopRightRadius: 15,
              borderTopWidth: 0.5,
              borderLeftWidth: 0.5,
              borderRightWidth: 0.5,
              borderColor: colors.gray,
            },
          }),
        }}
        initialRouteName="index"
      >
        <Tabs.Screen
          name="index"
          options={{
            title: translation?.home || "Home",
            tabBarStyle: { display: "none" },
            tabBarLabel: ({ focused, color }) => (
              <TabLabel
                title={translation?.home || "Home"}
                focused={focused}
                color={color}
              />
            ),
            tabBarIcon: ({ color }) => (
              <HouseIcon
                width={TabIconSize}
                height={TabIconSize}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="[restaurantId]"
          options={{
            title: translation?.orders || "Orders",
            tabBarLabel: ({ focused, color }) => (
              <TabLabel
                title={translation?.orders || "Orders"}
                focused={focused}
                color={color}
              />
            ),
            tabBarIcon: ({ color }) => (
              <OrderIcon size={TabIconSize + 4} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: translation?.settings || "Settings",
            tabBarLabel: ({ focused, color }) => (
              <TabLabel
                title={translation?.settings || "Settings"}
                focused={focused}
                color={color}
              />
            ),
            tabBarIcon: ({ color, focused }) => (
              <IconSizeContainer>
                <Ionicons
                  name={focused ? "settings-sharp" : "settings-outline"}
                  size={TabIconSize}
                  color={color}
                />
              </IconSizeContainer>
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
