import { getRestaurants } from "@/apis/adminApi";
import MenuIcon from "@/assets/svg/MenuIcon";
import { appLanguageAtom, appNotificationTokenAtom } from "@/atoms/appSetting";
import Header from "@/components/common/Header";
import RestaurantCard from "@/components/common/RestaurantCard";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import ThemedText from "@/components/ThemedText";
import { ADMIN_PATH } from "@/constants/navigation";
import useBackExit from "@/hooks/useBackExit";
import usePlatformToast from "@/hooks/usePlatformToast";
import { useRefreshControlProps } from "@/hooks/useRefreshControlProps";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { getUser } from "@/utils";
import { LegendList } from "@legendapp/list";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React from "react";
import {
  ActivityIndicator,
  Linking,
  RefreshControl,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

export default function RestaurantList() {
  const toast = usePlatformToast();
  const { colors } = useTheme() as Theme;
  const user = getUser();
  const router = useRouter();
  const appNotificationToken = useAtomValue(appNotificationTokenAtom);

  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = appLanguage?.translation || {};
  const refreshControlProps = useRefreshControlProps();
  useBackExit();
  const {
    data,
    isFetching,
    isLoading,
    isError,
    isFetchingNextPage,
    refetch,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["restaurants", appNotificationToken],
    queryFn: ({ pageParam = 1 }) =>
      getRestaurants({
        pageParam,
        device_token: appNotificationToken,
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage._meta) return undefined;
      const nextPage = lastPage._meta.current_page + 1;
      return nextPage <= lastPage._meta.page_count ? nextPage : undefined;
    },
    initialPageParam: 1,
  });

  const restaurants = data?.pages.flatMap((page) => page.items) || [];
  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handlePressMenu = () => router.push(ADMIN_PATH.APP_SETTINGS);
  const handlePressAddRestaurant = () => {
    const redireactUrl = `${process.env.EXPO_PUBLIC_BASE_API_URL}/site/auto-login?action=site/create-restaurant&token=${user?.userAccess?.access_token}&module=manager`;
    Linking.openURL(redireactUrl).catch((err) => {
      toast("Something went wrong", "error");
      return;
    });
  };

  return (
    <SafeAreaWrapper>
      <View style={{ backgroundColor: colors.background, flex: 1 }}>
        <Header
          title={translation?.select_restaurant || "Select Restaurant"}
          rightIcon={{
            icon: (
              <MenuIcon size={common.headerIconSize} color={colors.navGray} />
            ),
            onPress: handlePressMenu,
          }}
          titleStyle={{ color: colors.text }}
          subtitleStyle={{ color: colors.gray }}
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />
        {isLoading ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator size="small" color={colors.secondary} />
          </View>
        ) : isError ? null : (
          <>
            <LegendList
              recycleItems
              data={restaurants}
              keyExtractor={(item) => `${item.uuid}`}
              renderItem={({ item, index }) => {
                return <RestaurantCard {...item} index={index} />;
              }}
              ListFooterComponent={() =>
                isFetchingNextPage && (
                  <ActivityIndicator
                    size="small"
                    color={colors.secondary}
                    style={{ marginVertical: 16 }}
                  />
                )
              }
              refreshControl={
                <RefreshControl
                  refreshing={isFetching}
                  onRefresh={refetch}
                  {...refreshControlProps}
                />
              }
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              contentContainerStyle={{
                paddingBottom: 16,
                paddingHorizontal: 16,
                paddingVertical: 16,
              }}
              ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
            />
            <View
              style={{
                backgroundColor: colors.background,
                paddingVertical: 16,
                paddingBottom: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handlePressAddRestaurant}
              >
                <ThemedText
                  style={{
                    color: colors.text,
                    fontSize: RFValue(12),
                    fontFamily: "QuattrocentoSans_700Bold",
                  }}
                >
                  {translation?.or_add_a_new_restaurant}
                </ThemedText>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </SafeAreaWrapper>
  );
}
