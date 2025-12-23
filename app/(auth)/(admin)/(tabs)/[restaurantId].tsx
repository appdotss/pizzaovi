import { getOrders } from "@/apis/adminApi";
import OrderIcon from "@/assets/svg/OrderIcon";
import { appLanguageAtom } from "@/atoms/appSetting";
import CustomChips from "@/components/common/CustomChips";
import Header from "@/components/common/Header";
import OrderCard from "@/components/common/OrderCard/OrderCard";
import PageWrapper from "@/components/common/PageWrapper";
import ThemedText from "@/components/ThemedText";
import { ORDER_FILTER_TIMES } from "@/constants/appSettings";
import { ADMIN_PATH } from "@/constants/navigation";
import { getEzPrinterStatus } from "@/hooks/printer/ezPrinter";
import useBackPress from "@/hooks/useBackPress";
import { useRefreshControlProps } from "@/hooks/useRefreshControlProps";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { OrderResponse } from "@/types/order";
import { printerLogger } from "@/utils/printerLogger";
import { Ionicons } from "@expo/vector-icons";
import { LegendList } from "@legendapp/list";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useAtomValue } from "jotai";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { vs } from "react-native-size-matters";

export default function Orders() {
  useBackPress(ADMIN_PATH.LOGIN_SUCCESS_ADMIN);
  const refreshControlProps = useRefreshControlProps();
  const { restaurantId } = useLocalSearchParams();
  const { colors } = useTheme() as Theme;
  const router = useRouter();
  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = appLanguage?.translation || {};
  const [activeFilter, setActiveFilter] = useState<string | number | "all">(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      printerLogger.log(
        "Orders List page focused - Checking printer status..."
      );
      getEzPrinterStatus();
      setLogs(printerLogger.getLogs());
    }, [])
  );

  useEffect(() => {
    setLogs(printerLogger.getLogs());
    const unsubscribe = printerLogger.subscribe((newLogs) => {
      setLogs([...newLogs]);
    });
    return unsubscribe;
  }, []);

  const filterMap = ORDER_FILTER_TIMES({
    today: translation.today || "Today",
    yesterday: translation.yesterday || "Yesterday",
    seven_days: translation.seven_days || "7 days",
    thirty_days: translation.thirty_days || "30 days",
  });

  const getDay = useMemo(() => {
    return () => filterMap.find((item) => item.id === activeFilter)?.day || "";
  }, [filterMap, activeFilter]);

  const {
    data,
    isFetchingNextPage,
    refetch,
    fetchNextPage,
    hasNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["orders", restaurantId, getDay()],
    queryFn: ({ pageParam = 1 }) =>
      getOrders({
        pageParam,
        day: getDay(),
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage || !lastPage._meta) return undefined;
      const nextPage = lastPage._meta.current_page + 1;
      return nextPage <= lastPage._meta.page_count ? nextPage : undefined;
    },
    initialPageParam: 1,
    enabled: !!restaurantId,
  });

  const orders = useMemo(
    () => data?.pages.flatMap((page: OrderResponse) => page.items) || [],
    [data]
  );

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const handleBackPress = () => router.replace(ADMIN_PATH.LOGIN_SUCCESS_ADMIN);

  useEffect(() => {
    setActiveFilter(1);
  }, [restaurantId]);

  const isInitialLoading = isLoading && orders.length === 0;
  const hasData = orders.length > 0;

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={{ paddingVertical: 16, alignItems: "center" }}>
        <ActivityIndicator size="small" color={colors.secondary} />
      </View>
    );
  }, [isFetchingNextPage, colors.secondary]);

  const renderEmpty = useCallback(() => {
    if (isInitialLoading) return null;
    return (
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          flex: 1,
          paddingVertical: vs(50),
        }}
      >
        <OrderIcon size={RFValue(50)} color={colors.text} />
        <ThemedText style={{ color: colors.text, marginTop: vs(10) }}>
          {translation.no_orders || "No orders"}
        </ThemedText>
      </View>
    );
  }, [isInitialLoading, colors.text, translation.no_orders]);

  const renderError = () => (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        paddingHorizontal: common.pageSpacing,
      }}
    >
      <Ionicons
        name="alert-circle-outline"
        size={RFValue(50)}
        color={colors.error || colors.text}
      />
      <ThemedText
        style={{
          color: colors.text,
          marginTop: vs(10),
          textAlign: "center",
        }}
      >
        {(error as Error)?.message || "Failed to load orders"}
      </ThemedText>
      <TouchableOpacity
        onPress={handleRefresh}
        style={{
          marginTop: vs(16),
          paddingHorizontal: 24,
          paddingVertical: 12,
          backgroundColor: colors.secondary,
          borderRadius: 8,
        }}
      >
        <ThemedText style={{ color: colors.background }}>
          {translation.try_again || "Retry"}
        </ThemedText>
      </TouchableOpacity>
    </View>
  );

  const renderInitialLoader = () => (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
      }}
    >
      <ActivityIndicator animating size="small" color={colors.text} />
    </View>
  );

  return (
    <>
      <PageWrapper style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          title={translation?.orders || "Orders"}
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
          titleStyle={{ color: colors.text }}
          subtitleStyle={{ color: colors.gray }}
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />
        <View style={{ paddingHorizontal: common.pageSpacing }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              gap: 8,
              marginBottom: common.listSpacing,
            }}
          >
            <CustomChips
              data={filterMap}
              selectedId={activeFilter}
              onSelect={setActiveFilter}
              keyExtractor={(item) => item?.id ?? "all"}
              labelExtractor={(item) => item?.name}
              allSelected={false}
            />
          </ScrollView>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
          }}
        >
          {isInitialLoading && renderInitialLoader()}

          {isError && !hasData && renderError()}

          {!isInitialLoading && !isError && (
            <LegendList
              recycleItems
              data={orders}
              keyExtractor={(item, index) => `${item.uuid}-${index}`}
              renderItem={({ item }) => <OrderCard {...item} />}
              ListFooterComponent={renderFooter}
              ListEmptyComponent={renderEmpty}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={handleRefresh}
                  {...refreshControlProps}
                />
              }
              contentContainerStyle={{
                paddingBottom: RFValue(16),
                paddingHorizontal: RFValue(1),
                paddingVertical: RFValue(1),
                flexGrow: 1,
              }}
              ItemSeparatorComponent={() => (
                <View style={{ height: RFValue(6) }} />
              )}
              extraData={[isFetchingNextPage, isRefreshing]}
            />
          )}
        </View>
        <Pressable
          onPress={() => setShowLogs(!showLogs)}
          style={{
            padding: 10,
            alignItems: "center",
            backgroundColor: colors.background,
          }}
        >
          <ThemedText style={{ color: colors.primary, fontSize: 12 }}>
            {showLogs ? "Hide Printer Logs" : "Show Printer Logs"}
          </ThemedText>
        </Pressable>

        {showLogs && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "#1e1e1e",
              padding: 10,
              paddingTop: 50, // Avoid header
              zIndex: 9999, // Ensure it's on top
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <ThemedText style={{ color: "#fff", fontWeight: "bold" }}>
                Printer Logs
              </ThemedText>
              <Pressable onPress={() => setShowLogs(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </Pressable>
            </View>

            <ScrollView nestedScrollEnabled style={{ flex: 1 }}>
              {logs.length === 0 ? (
                <ThemedText style={{ color: "#666", fontSize: 12 }}>
                  No logs available...
                </ThemedText>
              ) : (
                logs.map((log, index) => (
                  <ThemedText
                    key={index}
                    style={{
                      color: "#00ff00",
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    {log}
                  </ThemedText>
                ))
              )}
            </ScrollView>
            <Pressable
              onPress={() => printerLogger.clear()}
              style={{
                marginTop: 10,
                alignItems: "center",
                padding: 10,
                backgroundColor: "#333",
                borderRadius: 5,
              }}
            >
              <ThemedText style={{ color: "#fff", fontSize: 12 }}>
                Clear Logs
              </ThemedText>
            </Pressable>
          </View>
        )}
      </PageWrapper>
    </>
  );
}
