import { getRestaurantsConfig, setRestaurantsConfig } from "@/apis/adminApi";
import { appLanguageAtom, appNotificationTokenAtom } from "@/atoms/appSetting";
import { userAtom } from "@/atoms/userAtom";
import Header from "@/components/common/Header";
import RestaurantSelectCard from "@/components/common/RestaurantSelectCard";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import ThemedButton from "@/components/common/ThemedButton";
import LoadingIndicator from "@/components/LoadingIndicator";
import { ADMIN_PATH } from "@/constants/navigation";
import useErrorFun from "@/hooks/useErrorHandler";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React, { useCallback, useEffect, useMemo } from "react";
import { FlatList, View } from "react-native";
import { useTheme } from "react-native-paper";

export default function RestaurantConfiguration() {
  const queryClient = useQueryClient();
  const { colors } = useTheme() as Theme;
  const router = useRouter();
  const appNotificationToken = useAtomValue(appNotificationTokenAtom);
  const user = useAtomValue(userAtom);
  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = appLanguage?.translation || {};
  const [configuredRestaurants, setConfiguredRestaurants] = React.useState<
    string[]
  >([]);
  const isZeroRestaurants = configuredRestaurants.length === 0;
  const errorHandler = useErrorFun();

  const {
    data,
    isFetchingNextPage,
    refetch,
    fetchNextPage,
    isLoading,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: [
      "restaurants-configuration",
      user?.userAccess?.access_token,
      appNotificationToken,
    ],
    queryFn: ({ pageParam = 1 }) =>
      getRestaurantsConfig({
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

  const {
    mutate: setRestaurantsConfigMutation,
    isPending: restaurantsConfigIsPending,
  } = useMutation({
    mutationFn: setRestaurantsConfig,
    onSuccess: () => {
      refetch();
      queryClient.invalidateQueries({
        queryKey: ["restaurants", appNotificationToken],
        refetchType: "all",
      });

      router.replace(ADMIN_PATH.LOGIN_SUCCESS_ADMIN);
    },
    onError: errorHandler,
  });

  const restaurants = useMemo(
    () => data?.pages.flatMap((page) => page.items) || [],
    [data]
  );

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleBackPress = useCallback(() => router.back(), [router]);

  const handlePressSave = useCallback(() => {
    setRestaurantsConfigMutation({
      restaurants: configuredRestaurants,
      device_token: appNotificationToken,
    });
  }, [
    setRestaurantsConfigMutation,
    configuredRestaurants,
    appNotificationToken,
  ]);

  const onChangeRestaurantSelect = useCallback((id: string) => {
    setConfiguredRestaurants((prevConfiguredRestaurants) => {
      if (prevConfiguredRestaurants?.includes(id)) {
        return prevConfiguredRestaurants?.filter((item) => item !== id);
      } else {
        return [...prevConfiguredRestaurants, id];
      }
    });
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: any }) => {
      return (
        <RestaurantSelectCard
          {...item}
          onChangeRestaurantSelect={onChangeRestaurantSelect}
          configuredRestaurants={configuredRestaurants}
        />
      );
    },
    [onChangeRestaurantSelect, configuredRestaurants]
  );

  const keyExtractor = useCallback((item: any, index: any) => item.uuid, []);

  const ListFooterComponent = useCallback(
    () => (
      <LoadingIndicator
        isLoading={isFetchingNextPage}
        color={colors.text}
        withPortal={false}
      />
    ),
    [isFetchingNextPage, colors.text]
  );

  const ItemSeparatorComponent = useCallback(
    () => <View style={{ height: 16 }} />,
    []
  );

  useEffect(() => {
    if (restaurants.length > 0) {
      const initialConfiguredIds = restaurants
        .filter((item) => item.is_configured)
        .map((item) => item.uuid);

      setConfiguredRestaurants(initialConfiguredIds);
    }
  }, [restaurants]);

  return (
    <SafeAreaWrapper>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          title={
            translation?.restaurant_configuration || "Restaurant Configuration"
          }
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
          // subtitle={
          //   translation?.restaurant_configuration_subtitle ||
          //   "You can add and manage your restaurants here."
          // }
        />
        <FlatList
          data={restaurants}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListFooterComponent={ListFooterComponent}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshing={false}
          onRefresh={refetch}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingVertical: 16,
          }}
          ItemSeparatorComponent={ItemSeparatorComponent}
          removeClippedSubviews={false}
        />
        <LoadingIndicator isLoading={isLoading} />
        <View
          style={{
            paddingVertical: 16,
            paddingHorizontal: 16,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedButton
            onPress={handlePressSave}
            loading={restaurantsConfigIsPending}
            disabled={restaurantsConfigIsPending || isZeroRestaurants}
            uppercase
            variant={"primary"}
            style={{
              backgroundColor:
                restaurantsConfigIsPending || isZeroRestaurants
                  ? colors.surfaceDisabled
                  : colors.primary,
            }}
            isFlexible={false}
            fullWidth
          >
            {translation?.save}
          </ThemedButton>
        </View>
      </View>
    </SafeAreaWrapper>
  );
}
