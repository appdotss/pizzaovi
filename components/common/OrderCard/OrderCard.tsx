import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAtomValue, useSetAtom } from "jotai";
import React, { memo, useCallback, useMemo } from "react";
import { Linking, TouchableOpacity, View } from "react-native";
import { Divider, useTheme } from "react-native-paper";

import CustomerInfo from "./CustomerInfo";
import OrderHeader from "./OrderHeader";
import OrderStatus from "./OrderStatus";

import { acceptOrder, rejectOrder } from "@/apis/adminApi";
import {
  appLanguageAtom,
  appSettingAtom,
  printerInfoAtom,
} from "@/atoms/appSetting";
import { selectedOrderAtom } from "@/atoms/orderAtom";
import ThemedText from "@/components/ThemedText";
import { ADMIN_PATH } from "@/constants/navigation";
import useErrorFun from "@/hooks/useErrorHandler";
import { useGetTimeAfterMinutes } from "@/hooks/useGetTimeAfterMinutes";
import { usePrinter } from "@/hooks/usePrinter";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import { OrderItem } from "@/types/order";
import { printerLogger } from "@/utils/printerLogger";
import CardWrapper from "../CardWrapper";
import AcceptOrderDialog from "./AcceptOrderDialog";
import OrderActionButtons from "./OrderActionButtons";
import OrderItems from "./OrderItems";
import PrinterOfflineDialog from "./PrinterOfflineDialog";
import RejectOrderDialog from "./RejectOrderDialog";
import { stylesCss } from "./styles";

const OrderCard = memo<OrderItem>((p) => {
  const { restaurantId } = useLocalSearchParams();
  const IsTestOrder = Boolean(p?.is_test);
  const [pinterOfflineDialog, setPinterOfflineDialog] = React.useState(false);
  const [showRejectModal, setShowRejectModal] = React.useState(false);
  const [showAcceptModal, setShowAcceptModal] = React.useState(false);

  const queryClient = useQueryClient();
  const router = useRouter();
  const setSelectedOrder = useSetAtom(selectedOrderAtom);
  const appLanguage = useAtomValue(appLanguageAtom);
  const translation = useMemo(
    () => appLanguage?.translation || {},
    [appLanguage]
  );
  const printerInfo = useAtomValue(printerInfoAtom);
  const appSetting = useAtomValue(appSettingAtom);
  const errorHandler = useErrorFun();
  const themeStyles = useTheme() as Theme;
  const styles = stylesCss(themeStyles);
  const getTimeAfterMinutes = useGetTimeAfterMinutes(
    appSetting?.accepted_time || []
  );

  const {
    printOrder,
    isConnected: printerConnected,
    isPrinting,
  } = usePrinter(printerInfo);

  const { mutate: rejectOrderMutation, isPending: isRejectPending } =
    useMutation({
      mutationFn: rejectOrder,
      onSuccess: ({ data }) => {
        if (data) {
          setShowRejectModal(false);
          queryClient.setQueriesData(
            { queryKey: ["orders", restaurantId] },
            (oldData: any) => {
              if (!oldData) return oldData;
              return {
                ...oldData,
                pages: oldData.pages.map((page: any) => ({
                  ...page,
                  items: page.items.map((item: any) =>
                    item.uuid === p.uuid
                      ? { ...data, products: item.products }
                      : item
                  ),
                })),
              };
            }
          );
        }
      },
      onError: (error: any) => {
        errorHandler(error);
      },
    });

  const { mutate: AcceptOrderMutation, isPending: isAcceptPending } =
    useMutation({
      mutationFn: acceptOrder,
      onSuccess: (data) => {
        if (data) {
          setShowAcceptModal(false);
          queryClient.setQueriesData(
            { queryKey: ["orders", restaurantId] },
            (oldData: any) => {
              if (!oldData) return oldData;
              return {
                ...oldData,
                pages: oldData.pages.map((page: any) => ({
                  ...page,
                  items: page.items.map((item: any) =>
                    item.uuid === p.uuid
                      ? { ...data, products: item.products }
                      : item
                  ),
                })),
              };
            }
          );
        }
      },
      onError: errorHandler,
    });

  const handlePressCard = useCallback(() => {
    setSelectedOrder(p);
    router.push({
      pathname: ADMIN_PATH.ORDER_DETAILS,
      params: {
        orderId: p?.order_no,
        restaurantId: restaurantId,
        orderUuid: p?.uuid,
      },
    } as any);
  }, [router, p, setSelectedOrder, restaurantId]);

  const handlePressPhone = useCallback(() => {
    Linking.openURL(`tel:${p?.contact_number}`);
  }, [p?.contact_number]);

  const handlePressReject = useCallback(() => setShowRejectModal(true), []);
  const handlePressAccept = useCallback(() => setShowAcceptModal(true), []);

  const handleRejectOrder = useCallback(
    (id: number) => {
      rejectOrderMutation({
        reject_reason_id: id,
        id: p?.uuid,
      });
    },
    [rejectOrderMutation, p?.uuid]
  );

  const handlePressAcceptOrder = useCallback(
    (id: string) => {
      AcceptOrderMutation({
        selected_time: id,
        restaurant_id: p?.uuid,
      });
    },
    [AcceptOrderMutation, p?.uuid]
  );

  const handlePressPrint = useCallback(async () => {
    printerLogger.log(`OrderCard: Print requested for Order ${p?.order_no}`);

    if (isPrinting) {
      printerLogger.log("OrderCard: Print ignored - Already printing");
      return;
    }

    if (!printerConnected) {
      printerLogger.log(
        "OrderCard: Print ignored - Printer offline/not connected"
      );
      setPinterOfflineDialog(true);
      return;
    }

    try {
      printerLogger.log("OrderCard: invoking printOrder...");
      await printOrder(p, translation, p?.products);
      printerLogger.log("OrderCard: printOrder completed");
    } catch (e: any) {
      printerLogger.log(`OrderCard: printOrder failed: ${e.message}, ${e}`);
    }
  }, [printerConnected, printOrder, p, translation]);

  return (
    <View style={{ paddingHorizontal: common.pageSpacing }}>
      <CardWrapper style={{ padding: 0 }}>
        <View style={styles.wrapper} testID="order-card">
          <OrderHeader
            orderNo={p?.order_no}
            orderDate={p?.order_date}
            transactionStatus={p?.transaction_status}
            refundAmount={p?.refund_amount}
            onPressPrint={handlePressPrint}
            isPrinting={isPrinting}
            printerConnected={printerConnected}
            styles={styles}
            themeStyles={themeStyles}
          />

          <Divider style={styles.divider} />
          <TouchableOpacity onPress={handlePressCard} activeOpacity={0.7}>
            <CustomerInfo
              userName={p?.user_name}
              contactNumber={p?.contact_number}
              address={p?.address}
              distance={p?.distance}
              onPressPhone={handlePressPhone}
              translation={translation}
              styles={styles}
              approxdeliverypickupTime={p?.approx_delivery_pickup_time}
            />

            {["Pending"].includes(p?.status) && (
              <>
                <Divider style={styles.divider} />
                <OrderStatus
                  shipping={p?.shipping}
                  paymentStatus={p?.payment_status}
                  expectedTime={p?.expected_time}
                  forNow={p?.for_now}
                  translation={translation}
                  styles={styles}
                />
              </>
            )}

            {p?.show_products && p?.products?.length > 0 && !IsTestOrder && (
              <>
                <Divider style={styles.divider} />
                <OrderItems
                  products={p?.products}
                  currencyCode={p?.currency_code}
                  shippingCharge={p?.shipping_charge}
                  subTotal={p?.sub_total}
                  total={p?.total}
                  tax={p?.tax}
                  taxPercentage={p?.tax_percentage}
                  additionalCharge={p?.additional_charge}
                  styles={styles}
                  themeStyles={themeStyles}
                />
              </>
            )}

            {!!p?.comments && (
              <>
                <Divider style={styles.divider} />
                <View style={styles.section}>
                  <ThemedText style={[styles.text, styles.bold]}>
                    {translation?.comment ?? "Comment"}
                  </ThemedText>
                  <ThemedText style={styles.text}>{p?.comments}</ThemedText>
                </View>
              </>
            )}

            {!!p.display_status && (
              <>
                <Divider style={styles.divider} />
                <View style={styles.section}>
                  <ThemedText style={styles.text}>
                    {p?.display_status}
                  </ThemedText>
                </View>
              </>
            )}
          </TouchableOpacity>
        </View>
        {!!p?.show_accept_reject && !IsTestOrder && (
          <OrderActionButtons
            onPressReject={handlePressReject}
            onPressAccept={handlePressAccept}
            translation={translation}
            styles={styles}
            themeStyles={themeStyles}
          />
        )}
        {IsTestOrder && (
          <>
            <Divider style={styles.divider} />
            <View style={styles.section}>
              <ThemedText
                style={[
                  styles.textXl,
                  {
                    textAlign: "center",
                  },
                ]}
              >
                This is a test order
              </ThemedText>
            </View>
          </>
        )}
      </CardWrapper>

      <PrinterOfflineDialog
        visible={pinterOfflineDialog}
        onClose={() => setPinterOfflineDialog(false)}
        translation={translation}
        themeStyles={themeStyles}
      />

      <RejectOrderDialog
        visible={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onReject={handleRejectOrder}
        rejectReasons={appSetting?.reject_reasons || []}
        translation={translation}
        styles={styles}
        themeStyles={themeStyles}
        isLoading={isRejectPending}
      />

      <AcceptOrderDialog
        visible={showAcceptModal}
        onClose={() => setShowAcceptModal(false)}
        onAccept={handlePressAcceptOrder}
        acceptedTimes={appSetting?.accepted_time || []}
        getTimeAfterMinutes={getTimeAfterMinutes}
        isLoading={isAcceptPending}
        translation={translation}
        styles={styles}
        themeStyles={themeStyles}
      />
    </View>
  );
});

export default OrderCard;

OrderCard.displayName = "OrderCard";
