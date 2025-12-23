import EditIcon from "@/assets/svg/EditIcon";
import { commonAtom } from "@/atoms/commonAtom";
import { SettingIconSize } from "@/constants";
import { ADMIN_PATH } from "@/constants/navigation";
import Can from "@/hooks/Can";
import { Theme } from "@/theme/ThemeProvider";
import { Action, actionType } from "@/utils/permissions";
import Entypo from "@expo/vector-icons/Entypo";
import { RelativePathString, useRouter } from "expo-router";
import { useSetAtom } from "jotai";
import React, { ReactNode } from "react";
import { TouchableOpacity, View } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { moderateScale } from "react-native-size-matters";
import ThemedText from "../ThemedText";
import SectionCardWrapper from "./SectionCardWrapper";

export type AppSettingCardProps = {
  id: number;
  name: string;
  url: RelativePathString;
  subtitle?: string;
  icon?: ReactNode;
  actionIcon: "" | "pen" | "arrow-right";
  type?: "logout" | "api" | "can";
  apiUrl?: string;
  action?: Action;
  actionType?: actionType;
  handlePressLogout?: () => void;
  disabled?: boolean;
  showIcon?: boolean;
};

export default function AppSettingCard({
  name,
  subtitle,
  actionIcon,
  icon,
  type,
  url,
  apiUrl = "",
  handlePressLogout,
  disabled = false,
  showIcon = true,
  action,
  actionType,
}: AppSettingCardProps) {
  const setCommonValue = useSetAtom(commonAtom);
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const IconMapping = {
    pen: <EditIcon size={SettingIconSize - RFValue(6)} color={colors.gray} />,
    "arrow-right": (
      <Entypo
        name="chevron-small-right"
        size={SettingIconSize}
        color={colors.gray}
      />
    ),
    "": null,
  };
  const actionMap = {
    logout: () => handlePressLogout && handlePressLogout(),
    api: () => {
      setCommonValue((prev) => ({
        ...prev,
        other_page: apiUrl,
      }));
      return router.push(ADMIN_PATH.OTHER_PAGES(name));
    },
    default: () => router.push(url),
  };

  const handlePressTab = () => {
    (actionMap[type as "logout" | "api"] ?? actionMap.default)();
  };
  return (
    <Can action={action as Action} do={actionType as actionType}>
      <SectionCardWrapper
        style={{
          flexDirection: "row",
        }}
      >
        <TouchableOpacity
          style={{ flexDirection: "row", width: "100%" }}
          activeOpacity={1}
          onPress={handlePressTab}
          disabled={disabled}
        >
          <View
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              opacity: disabled ? 0.5 : 1,
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              {icon}
              <View style={{ flex: 1, marginLeft: 10 }}>
                <ThemedText
                  style={{
                    color: colors.text,
                    fontSize: RFValue(12),
                    fontFamily: "QuattrocentoSans_400Regular",
                  }}
                >
                  {name}
                </ThemedText>
                {subtitle && (
                  <ThemedText
                    style={{
                      color: colors.text,
                      fontSize: RFValue(10),
                      fontFamily: "QuattrocentoSans_400Regular",
                    }}
                  >
                    {subtitle}
                  </ThemedText>
                )}
              </View>
            </View>
          </View>

          {type !== "logout" && showIcon ? (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <View
                style={{
                  backgroundColor: "white",
                  borderRadius: 50,
                  shadowColor: colors.text,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.1,
                  shadowRadius: 5,
                  elevation: 3,
                  width: moderateScale(30),
                  height: moderateScale(30),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {IconMapping[actionIcon]}
              </View>
            </View>
          ) : (
            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <View
                style={{
                  backgroundColor: "transparent",
                  width: moderateScale(30),
                  height: moderateScale(30),
                }}
              />
            </View>
          )}
        </TouchableOpacity>
      </SectionCardWrapper>
    </Can>
  );
}
