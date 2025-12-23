import { getRestaurant } from "@/apis/adminApi";
import DeliveryBikeIcon from "@/assets/svg/DeliveryBikeIcon";
import TakeAwayIcon from "@/assets/svg/TakeAwayIcon";
import { appLanguageAtom } from "@/atoms/appSetting";
import { restaurantAtom } from "@/atoms/restaurantAtom";
import { userAtom } from "@/atoms/userAtom";
import Header from "@/components/common/Header";
import RestaurantSettingCard from "@/components/common/RestaurantSettingCard";
import TextSkeleton from "@/components/common/TextSkeleton";
import ThemedText from "@/components/ThemedText";
import { ADMIN_PATH } from "@/constants/navigation";
import useBackPress from "@/hooks/useBackPress";
import { useRefreshControlProps } from "@/hooks/useRefreshControlProps";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { storage } from "@/utils/mmkv";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

const getBoolean = (value: any) => {
  return value === 1 || value === "1" || value === true || value === "true";
};

export default function Settings() {
  const refreshControlProps = useRefreshControlProps();
  const restaurantID = storage.getString("restaurant_id") || "";
  const selectedRestaurant = useAtomValue(restaurantAtom);
  useBackPress(ADMIN_PATH.RESTAURANT_ORDERS(restaurantID));
  const { colors } = useTheme() as Theme;
  const queryClient = useQueryClient();
  const appLanguage = useAtomValue(appLanguageAtom);
  const user = useAtomValue(userAtom);
  const translation = appLanguage?.translation || {};
  const router = useRouter();
  const {
    data: restaurant,
    isLoading: restaurantLoading,
    error: restaurantError,
    isError,
    refetch,
  } = useQuery({
    queryKey: [
      "restaurant",
      selectedRestaurant?.uuid,
      user.userAccess?.access_token,
    ],
    queryFn: getRestaurant,
    staleTime: 0,
  });
  const Settings = [
    {
      id: 1,
      name: translation.delivery || "Delivery",
      description: getBoolean(restaurant?.is_delivery_closed)
        ? translation.offline || "Offline Delivery"
        : translation.online || "Reopen Delivery",
      icon: (
        <DeliveryBikeIcon width={common.commonIconSize} color={colors.text} />
      ),
      dialogIcon: (
        <DeliveryBikeIcon
          width={common.commonIconSize + 10}
          color={colors.text}
        />
      ),
      is_delivery: getBoolean(restaurant?.is_delivery),
      is_delivery_closed: getBoolean(restaurant?.is_delivery_closed),
      type: "delivery" as "delivery",
    },
    {
      id: 2,
      name: translation.pickup || "Pickup",
      description: getBoolean(restaurant?.is_pickup_closed)
        ? translation.offline || "Offline Pickup"
        : translation.online || "Reopen Pickup",
      icon: <TakeAwayIcon size={common.commonIconSize} color={colors.text} />,
      dialogIcon: (
        <TakeAwayIcon size={common.commonIconSize + 10} color={colors.text} />
      ),
      is_pickup: getBoolean(restaurant?.is_pickup),
      type: "pickup" as "pickup",
      is_pickup_closed: getBoolean(restaurant?.is_pickup_closed),
    },
  ];
  const handleBackPress = () => {
    router.navigate(ADMIN_PATH.RESTAURANT_ORDERS(restaurantID));
  };
  const handleRefresh = () => {
    queryClient.resetQueries({
      queryKey: [
        "restaurant",
        selectedRestaurant?.uuid,
        user.userAccess?.access_token,
      ],
    });
    refetch();
  };

  if (restaurantError) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ThemedText style={{ color: colors.text }}>
          {restaurantError?.message || "Something went wrong try to reload"}
        </ThemedText>
      </View>
    );
  }

  return (
    <>
      <Header
        title={translation.settings || "Settings"}
        leftIcon={{
          icon: (
            <Ionicons
              name="chevron-back"
              size={common.headerIconSize}
              color={colors.navGray}
            />
          ),
          onPress: handleBackPress,
          style: {
            marginRight: 16,
          },
        }}
        rightIcon={{
          icon: (
            <MaterialCommunityIcons
              name="refresh"
              size={common.headerIconSize}
              color={colors.navGray}
            />
          ),
          onPress: handleRefresh,
        }}
        titleStyle={{ color: colors.text }}
        subtitleStyle={{ color: colors.gray }}
        containerStyle={{ backgroundColor: "transparent" }}
        titlePosition="center"
      />
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {restaurantLoading ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ActivityIndicator animating size="small" color={colors.text} />
          </View>
        ) : isError ? null : (
          <FlatList
            data={Settings}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item }) => {
              return <RestaurantSettingCard {...item} />;
            }}
            ListHeaderComponent={() => (
              <>
                {restaurantLoading ? (
                  <TextSkeleton width={100} />
                ) : (
                  <ThemedText
                    style={{
                      color: colors.text,
                      fontSize: RFValue(16),
                      fontFamily: "EBGaramond_600SemiBold",
                    }}
                  >
                    {restaurant?.name}
                  </ThemedText>
                )}
              </>
            )}
            ListEmptyComponent={
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {restaurantLoading ? (
                  <ActivityIndicator
                    animating
                    size="large"
                    color={colors.text}
                  />
                ) : (
                  <ThemedText
                    style={{ color: colors.text, textAlign: "center" }}
                  >
                    No settings found
                  </ThemedText>
                )}
              </View>
            }
            onEndReachedThreshold={0.5}
            refreshControl={
              <RefreshControl
                refreshing={restaurantLoading}
                onRefresh={handleRefresh}
                {...refreshControlProps}
              />
            }
            contentContainerStyle={{
              paddingBottom: 16,
              gap: 16,
              paddingHorizontal: 16,
              flexGrow: 1,
            }}
          />
        )}
      </View>
    </>
  );
}
