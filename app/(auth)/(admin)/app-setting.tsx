import HouseIcon from "@/assets/svg/HouseIcon";
import LogOutIcon from "@/assets/svg/LogOutIcon";
import LogOutIconFill from "@/assets/svg/LogOutIconFill";
import UserIcon from "@/assets/svg/UserIcon";
import {
  appLanguageAtom,
  appSettingAtom,
  printerInfoAtom,
} from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import AppSettingCard from "@/components/common/AppSettingCard";
import Header from "@/components/common/Header";
import IconSizeContainer from "@/components/common/IconSizeContainer";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import TabLabel from "@/components/common/TabLabel";
import LogoutModal from "@/components/modal/LogoutModal";
import { TabIconSize } from "@/constants";
import { ADMIN_PATH, COMMON_ROUTES } from "@/constants/navigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { SettingList } from "@/types/common";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LegendList } from "@legendapp/list";
import { RelativePathString, useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React, { useState } from "react";
import { View } from "react-native";
import { Pressable } from "react-native-gesture-handler";
import { useTheme } from "react-native-paper";

export default function AppSetting() {
  const user = useAtomValue(userAtom);
  // const roleBasedPaths = roleBasedPath();
  // const role = user?.role as keyof typeof roleBasedPaths;
  // const path = roleBasedPaths[role];
  // useBackPress(path.home);
  const router = useRouter();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const { colors } = useTheme() as Theme;
  const language = useAtomValue(appLanguageAtom);
  const translation = language?.translation || {};
  const printerInfo = useAtomValue(printerInfoAtom);
  const appSetting = useAtomValue(appSettingAtom);
  const appLanguage = appSetting?.languages?.find(
    (item) => item.language_id === user.language_id
  );
  const IconSize = 18;
  const iconMapping = {
    5: <MaterialIcons name="privacy-tip" size={IconSize} color={colors.text} />,
    6: <AntDesign name="info-circle" size={IconSize} color={colors.text} />,
    7: <FontAwesome5 name="cookie" size={IconSize} color={colors.text} />,
    8: <AntDesign name="info-circle" size={IconSize} color={colors.text} />,
  };
  const otherPages = appSetting?.pages?.map((item, index) => {
    return {
      id: index + 5,
      name: item.title,
      apiUrl: item.url,
      icon: iconMapping[`${index + 5}` as "5" | "6" | "7" | "8"],
      actionIcon: "arrow-right" as "",
      type: "api" as "api" | "logout",
    };
  });

  const handleBackPress = () => router.replace(ADMIN_PATH.LOGIN_SUCCESS_ADMIN);
  const handlePressLogout = () => {
    setShowLogoutDialog(true);
  };
  const settingList: SettingList[] = [
    {
      id: 1,
      name: translation.restaurant_configuration || "Restaurant Configuration",
      url: ADMIN_PATH.RESTAURANT_CONFIGURATION,
      icon: (
        <Ionicons name="restaurant" size={IconSize - 3} color={colors.text} />
      ),
      actionIcon: "arrow-right",
      action: "view",
      actionType: "restaurant_configuration",
    },
    {
      id: 2,
      name: translation.profile || "Profile",
      url: COMMON_ROUTES.PROFILE,
      icon: <UserIcon size={IconSize} color={colors.text} />,
      actionIcon: "pen",
      action: "view",
      actionType: "profile",
    },
    {
      id: 3,
      name: translation.language || "Language",
      url: COMMON_ROUTES.LANGUAGE,
      subtitle: appLanguage?.name,
      icon: (
        <MaterialCommunityIcons
          name="web"
          size={IconSize}
          color={colors.text}
        />
      ),
      actionIcon: "pen",
      action: "view",
      actionType: "language",
    },
    {
      id: 4,
      name: translation.printer || "Printer",
      subtitle: printerInfo?.deviceName || translation?.no_printer_selected,
      url: COMMON_ROUTES.PRINTER,
      icon: <MaterialIcons name="print" size={IconSize} color={colors.text} />,
      actionIcon: "arrow-right",
      action: "view",
      actionType: "printer",
    },
    ...(otherPages ?? ([] as any)),
    {
      id: 90,
      name: translation?.logout || "Logout",
      type: "logout",
      url: "" as RelativePathString,
      icon: <LogOutIconFill size={IconSize} color={colors.text} />,
      action: "logout",
      actionType: "logout",
      actionIcon: "",
    },
  ];
  // const settingLists: SettingList[] = [
  // {
  //   id: 12,
  //   name: "Recipe Management",
  //   url: ADMIN_PATH.RECIPE_MANAGEMENT,
  //   icon: <Ionicons name="restaurant" size={IconSize} color={colors.text} />,
  //   actionIcon: "arrow-right",
  //   action: "view",
  //   actionType: "recipe_management",
  // },
  // ];
  return (
    <SafeAreaWrapper>
      <View style={{ backgroundColor: colors.background, flex: 1 }}>
        <Header
          title={translation?.settings || "Settings"}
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
          rightIcon={{
            icon: (
              <LogOutIcon size={common.headerIconSize} color={colors.navGray} />
            ),
            onPress: handlePressLogout,
          }}
          titleStyle={{ color: colors.text }}
          subtitleStyle={{ color: colors.gray }}
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />

        <LegendList
          data={settingList}
          keyExtractor={(item, index) =>
            item?.id.toString() || index.toString()
          }
          renderItem={({ item }) => {
            return (
              <AppSettingCard {...item} handlePressLogout={handlePressLogout} />
            );
          }}
          onEndReachedThreshold={0.5}
          contentContainerStyle={{
            paddingBottom: 16,
            paddingHorizontal: 16,
            paddingVertical: 16,
          }}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
          recycleItems
        />
        <View
          style={{
            backgroundColor: colors.tabbar,
            borderBottomColor: "transparent",
            borderBottomWidth: 0,
            shadowColor: "rgba(0, 0, 0, 1)",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.25,
            shadowRadius: 8,
            alignItems: "center",
            elevation: 8,
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            borderTopWidth: 0.5,
            borderLeftWidth: 0.5,
            borderRightWidth: 0.5,
            borderColor: colors.gray,
          }}
        >
          <Pressable
            onPress={handleBackPress}
            style={{
              flexDirection: "column",
              alignItems: "center",
              padding: 8,
              width: "100%",
            }}
          >
            <>
              <IconSizeContainer>
                <HouseIcon
                  width={TabIconSize}
                  height={TabIconSize}
                  color={colors.text}
                />
              </IconSizeContainer>
              <TabLabel
                title={translation?.home || "Home"}
                focused={false}
                color={colors.text}
              />
            </>
          </Pressable>
        </View>
        <LogoutModal
          showLogoutDialog={showLogoutDialog}
          setShowLogoutDialog={setShowLogoutDialog}
        />
      </View>
    </SafeAreaWrapper>
  );
}
