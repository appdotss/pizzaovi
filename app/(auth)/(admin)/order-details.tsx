import { getOrders } from "@/apis/adminApi";
import { appLanguageAtom, printerInfoAtom } from "@/atoms/appSetting";
import { selectedOrderAtom } from "@/atoms/orderAtom";
import Header from "@/components/common/Header";
import PrinterOfflineDialog from "@/components/common/OrderCard/PrinterOfflineDialog";
import PageWrapper from "@/components/common/PageWrapper";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import ThemedText from "@/components/ThemedText";
import { usePrinter } from "@/hooks/usePrinter";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useAtomValue, useSetAtom } from "jotai";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Divider, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

import { getEzPrinterStatus } from "@/hooks/printer/ezPrinter";
import { printerLogger } from "@/utils/printerLogger";

export default function OrderDetails() {
  const { orderUuid } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme() as Theme;
  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = useMemo(
    () => appLanguage?.translation || {},
    [appLanguage]
  );
  const printerInfo = useAtomValue(printerInfoAtom);
  const {
    printOrder,
    isConnected: printerConnected,
    isPrinting,
  } = usePrinter(printerInfo);
  const [printerOfflineDialog, setPrinterOfflineDialog] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      printerLogger.log(
        "OrderDetails page focused - Checking printer status..."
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

  const setSelectedOrder = useSetAtom(selectedOrderAtom);

  const { data: apiOrderData, isLoading } = useQuery({
    queryKey: ["order-details", orderUuid],
    queryFn: () =>
      getOrders({
        order_uuid: orderUuid as string,
      }),
    enabled: !!orderUuid,
  });

  const orderData = useMemo(() => {
    return apiOrderData?.items?.[0];
  }, [apiOrderData]);

  useEffect(() => {
    return () => {
      setSelectedOrder(null);
    };
  }, [setSelectedOrder]);

  const handleBackPress = useCallback(() => {
    setSelectedOrder(null);
    router.back();
  }, [setSelectedOrder, router]);

  const handlePressPrint = useCallback(async () => {
    if (isPrinting) return;
    if (!printerConnected) {
      setPrinterOfflineDialog(true);
      return;
    }
    if (orderData) {
      await printOrder(orderData, translation, orderData?.products || []);
    }
  }, [printerConnected, printOrder, orderData, translation]);

  const handlePressPhone = useCallback(() => {
    if (orderData?.contact_number) {
      Linking.openURL(`tel:${orderData.contact_number}`);
    }
  }, [orderData?.contact_number]);

  const calculateDeliveryTime = useCallback(
    (acceptRejectTime: string, deliveryMinutes: string | null): string => {
      if (!deliveryMinutes) return acceptRejectTime;

      try {
        const minutes = parseInt(deliveryMinutes, 10);
        if (isNaN(minutes)) return acceptRejectTime;

        const [timePart, datePart] = acceptRejectTime.split(" ");
        if (!timePart || !datePart) return acceptRejectTime;

        const [hours, mins] = timePart.split(":").map(Number);
        const [day, month, year] = datePart.split("-").map(Number);

        const date = new Date(year, month - 1, day, hours, mins);
        date.setMinutes(date.getMinutes() + minutes);

        const newHours = date.getHours().toString().padStart(2, "0");
        const newMins = date.getMinutes().toString().padStart(2, "0");
        const newDay = date.getDate().toString().padStart(2, "0");
        const newMonth = (date.getMonth() + 1).toString().padStart(2, "0");
        const newYear = date.getFullYear();

        return `${newHours}:${newMins} ${newDay}-${newMonth}-${newYear}`;
      } catch (error) {
        console.error("Error calculating delivery time:", error);
        return acceptRejectTime;
      }
    },
    []
  );

  if (isLoading && !orderData) {
    return (
      <PageWrapper style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          title={translation?.order_details || "Order Details"}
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
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="small" color={colors.secondary} />
        </View>
      </PageWrapper>
    );
  }

  if (!orderData) {
    return null;
  }

  return (
    <SafeAreaWrapper>
      <PageWrapper
        style={{
          flex: 1,
          backgroundColor: colors.background,
        }}
      >
        <Header
          title={`${translation?.order_details || "Order Details"} ${
            orderData?.order_no || ""
          }`}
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
              <Ionicons
                name="print-outline"
                size={common.headerIconSize}
                color={printerConnected ? colors.text : colors.error}
              />
            ),
            onPress: handlePressPrint,
            props: {
              disabled: isPrinting,
            },
            style: {
              opacity: isPrinting ? 0.5 : 1,
            },
          }}
          titleStyle={{
            color: colors.text,
            fontSize: RFValue(14),
            textAlign: "center",
          }}
          containerStyle={{ backgroundColor: "transparent" }}
          titlePosition="center"
        />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 24,
          }}
        >
          {orderData?.accept_reject_time && (
            <View style={styles.centerSection}>
              <ThemedText variant="body" style={styles.centerText}>
                {orderData.accept_reject_time}
              </ThemedText>
            </View>
          )}

          {orderData?.order_no && (
            <View style={styles.centerSection}>
              <ThemedText style={styles.centerText}>
                {orderData.order_no}
              </ThemedText>
            </View>
          )}

          {orderData?.status && (
            <View style={styles.centerSection}>
              <ThemedText variant="body" style={styles.centerText}>
                {orderData.status}
              </ThemedText>
            </View>
          )}

          {(orderData?.restaurant_name ||
            orderData?.shipping ||
            orderData?.expected_time ||
            orderData?.for_now) && (
            <>
              <Divider style={styles.divider} />

              {orderData?.restaurant_name && (
                <View style={styles.centerSection}>
                  <ThemedText style={styles.centerText}>
                    {orderData.restaurant_name}
                  </ThemedText>
                </View>
              )}

              <Divider style={styles.divider} />

              {orderData?.shipping && (
                <View style={styles.centerSection}>
                  <ThemedText variant="body" style={styles.centerText}>
                    {orderData.shipping}
                  </ThemedText>
                </View>
              )}

              {orderData?.expected_time && (
                <View style={styles.section}>
                  <ThemedText variant="body" style={styles.centerText}>
                    {translation?.expected_time || "Expected Time:"}
                  </ThemedText>
                  <ThemedText
                    variant="body"
                    style={[styles.centerText, { marginTop: 8 }]}
                  >
                    {orderData.expected_time}
                  </ThemedText>
                </View>
              )}

              {orderData?.for_now && (
                <View style={styles.centerSection}>
                  <ThemedText variant="body" style={styles.centerText}>
                    {orderData.for_now}
                  </ThemedText>
                </View>
              )}
            </>
          )}

          {orderData?.products && orderData.products.length > 0 && (
            <>
              <Divider style={styles.divider} />

              <View style={styles.section}>
                {orderData.products.map((product, pIndex) => (
                  <View key={pIndex} style={{ marginTop: pIndex > 0 ? 12 : 0 }}>
                    <View style={styles.between}>
                      <ThemedText variant="body">
                        {product?.quantity || 0} × {product?.name || ""}
                        {product?.sub_product_name
                          ? ` (${product?.sub_product_name})`
                          : ""}
                      </ThemedText>
                      <ThemedText variant="body" style={styles.bold}>
                        {orderData?.currency_code || ""}
                        {(
                          (product?.price || 0) * (product?.quantity || 0)
                        ).toFixed(2)}
                      </ThemedText>
                    </View>

                    {product.extraChoices?.map((choice, cIndex) => (
                      <View
                        key={cIndex}
                        style={{ marginLeft: 16, marginTop: 4 }}
                      >
                        <ThemedText variant="caption" style={styles.bold}>
                          {choice?.name || ""}
                        </ThemedText>
                        {choice.extraChoiceItems?.map((item, iIndex) => (
                          <View
                            key={iIndex}
                            style={[
                              styles.between,
                              { marginLeft: 12, marginTop: 2 },
                            ]}
                          >
                            <ThemedText variant="caption">
                              + {item?.name || ""}
                            </ThemedText>
                            <ThemedText variant="caption">
                              {orderData?.currency_code || ""}
                              {Number(item?.price || 0).toFixed(2)}
                            </ThemedText>
                          </View>
                        ))}
                      </View>
                    ))}
                  </View>
                ))}

                <View style={styles.totalSection}>
                  <View style={[styles.between, styles.highlighted]}>
                    <ThemedText style={styles.bold}>
                      {translation?.subtotal_print || "Subtotal"}
                    </ThemedText>
                    <ThemedText style={styles.bold}>
                      {orderData?.currency_code || ""}
                      {orderData?.sub_total?.toFixed(2) || "0.00"}
                    </ThemedText>
                  </View>
                  <View style={[styles.between, styles.highlighted]}>
                    <ThemedText style={styles.bold}>
                      {translation?.total || "Total"}
                    </ThemedText>
                    <ThemedText style={styles.bold}>
                      {orderData?.currency_code || ""}
                      {orderData?.total?.toFixed(2) || "0.00"}
                    </ThemedText>
                  </View>
                </View>
              </View>
            </>
          )}

          <Divider style={styles.divider} />

          {orderData?.user_name && (
            <View style={styles.centerSection}>
              <ThemedText variant="body" style={styles.centerText}>
                {orderData.user_name}
              </ThemedText>
            </View>
          )}

          {orderData?.contact_number && (
            <View style={styles.centerSection}>
              <Pressable onPress={handlePressPhone}>
                <ThemedText
                  variant="body"
                  style={[styles.centerText, { color: colors.primary }]}
                >
                  {translation?.phone_number || "Phone:"}{" "}
                  {orderData?.contact_number || ""}
                </ThemedText>
              </Pressable>
            </View>
          )}

          {orderData?.previous_order && (
            <View style={styles.centerSection}>
              <ThemedText variant="body" style={styles.centerText}>
                {translation?.previous_order_54 || "Previous order:"}{" "}
                {orderData?.previous_order || ""}
              </ThemedText>
            </View>
          )}

          <Divider style={styles.divider} />

          {orderData?.payment_status && (
            <View style={styles.centerSection}>
              <ThemedText variant="body" style={styles.centerText}>
                {orderData.payment_status}
              </ThemedText>
            </View>
          )}

          {orderData?.payment_type && (
            <View style={styles.centerSection}>
              <ThemedText
                variant="body"
                style={[styles.centerText, styles.grayText]}
              >
                {orderData.payment_type}
              </ThemedText>
            </View>
          )}

          {orderData?.accept_reject_time &&
            orderData?.approx_delivery_pickup_time && (
              <>
                <Divider style={styles.divider} />

                <View style={styles.centerSection}>
                  <ThemedText variant="body" style={styles.centerText}>
                    {translation?.accepted_time || "Accepted time:"}
                  </ThemedText>
                  <ThemedText
                    variant="body"
                    style={[styles.centerText, styles.grayText]}
                  >
                    {calculateDeliveryTime(
                      orderData.accept_reject_time,
                      orderData.approx_delivery_pickup_time
                    )}
                  </ThemedText>
                </View>
              </>
            )}

          {orderData?.address && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.section}>
                <ThemedText variant="body" style={styles.centerText}>
                  {translation?.address || "Address:"}
                </ThemedText>
                <ThemedText variant="caption" style={styles.centerText}>
                  {orderData.address}
                </ThemedText>
              </View>
            </>
          )}

          {orderData?.comments && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.section}>
                <ThemedText variant="caption" style={styles.centerText}>
                  {translation?.comment || "Comments:"}
                </ThemedText>
                <ThemedText variant="body" style={styles.centerText}>
                  {orderData.comments}
                </ThemedText>
              </View>
            </>
          )}

          {orderData?.distance && (
            <View style={[styles.section, { marginTop: 8 }]}>
              <ThemedText variant="caption" style={styles.centerText}>
                {translation?.distance_km || "Distance:"}{" "}
                {orderData?.distance || ""}
              </ThemedText>
            </View>
          )}

          <Divider style={[styles.divider, { marginTop: 20 }]} />

          <Pressable
            onPress={() => setShowLogs(!showLogs)}
            style={{ padding: 10, alignItems: "center" }}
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
        </ScrollView>
      </PageWrapper>

      <PrinterOfflineDialog
        visible={printerOfflineDialog}
        onClose={() => setPrinterOfflineDialog(false)}
        translation={translation}
        themeStyles={{ colors } as Theme}
      />
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  centerSection: {
    paddingVertical: 8,
  },
  centerText: {
    textAlign: "center",
  },
  section: {
    paddingVertical: 4,
  },
  divider: {
    marginVertical: 8,
    height: 1,
  },
  between: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  bold: {
    fontFamily: "QuattrocentoSans_700Bold",
  },
  totalSection: {
    marginTop: 16,
    gap: 8,
  },
  highlighted: {
    paddingVertical: 4,
  },
  grayText: {
    opacity: 0.6,
  },
});
