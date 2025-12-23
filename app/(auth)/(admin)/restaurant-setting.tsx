import HouseIcon from "@/assets/svg/HouseIcon";
import { appLanguageAtom } from "@/atoms/appSetting";
import AppSettingCard from "@/components/common/AppSettingCard";
import Header from "@/components/common/Header";
import IconSizeContainer from "@/components/common/IconSizeContainer";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import LogoutModal from "@/components/modal/LogoutModal";
import ThemedText from "@/components/ThemedText";
import { TabIconSize } from "@/constants";
import { ADMIN_PATH } from "@/constants/navigation";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { SettingList } from "@/types/common";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LegendList } from "@legendapp/list";
import { useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React, { useState } from "react";
import { View } from "react-native";
import { TouchableRipple, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

export default function RestaurantSetting() {
  const router = useRouter();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const { colors } = useTheme() as Theme;
  const language = useAtomValue(appLanguageAtom);
  const translation = language?.translation || {};

  const handleBackPress = () => router.back();
  const handlePressLogout = () => {
    setShowLogoutDialog(true);
  };
  const settingList: SettingList[] = [
    {
      id: 1,
      name: "Employee Management",
      url: ADMIN_PATH.EMPLOYEE_MANAGEMENT,
      icon: <Ionicons name="people" size={TabIconSize} color={colors.text} />,
      actionIcon: "arrow-right",
      action: "view",
      actionType: "employee_management",
    },
    {
      id: 2,
      name: "Inventory Management",
      url: ADMIN_PATH.INVENTORY_MANAGEMENT,
      icon: <Ionicons name="cube" size={TabIconSize} color={colors.text} />,
      actionIcon: "arrow-right",
      action: "view",
      actionType: "inventory_management",
    },
  ];

  return (
    <SafeAreaWrapper>
      <View style={{ backgroundColor: colors.background, flex: 1 }}>
        <Header
          title="Restaurant settings"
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
        />

        <LegendList
          recycleItems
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
          }}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        />
        <View
          style={{
            backgroundColor: colors.tabbar,
            borderColor: "transparent",
            borderBottomColor: "transparent",
            borderBottomWidth: 0,
            shadowColor: "rgba(0, 0, 0, 1)",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.25,
            shadowRadius: 8,
            alignItems: "center",
            elevation: 8,
          }}
        >
          <TouchableRipple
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
              <ThemedText
                style={{
                  color: colors.text,
                  width: "100%",
                  marginLeft: RFValue(2),
                  textAlign: "center",
                  fontSize: RFValue(8),
                  fontWeight: "normal",
                  fontFamily: "QuattrocentoSans_700Bold",
                  textTransform: "capitalize",
                }}
              >
                {translation?.home || "Home"}
              </ThemedText>
            </>
          </TouchableRipple>
        </View>
        <LogoutModal
          showLogoutDialog={showLogoutDialog}
          setShowLogoutDialog={setShowLogoutDialog}
        />
      </View>
    </SafeAreaWrapper>
  );
}
