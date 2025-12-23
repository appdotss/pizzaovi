import ThemedText from "@/components/ThemedText";
import { Theme } from "@/theme/ThemeProvider";
import common from "@/theme/common";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { memo } from "react";
import { TouchableOpacity, View } from "react-native";
import { Divider } from "react-native-paper";
import { s } from "react-native-size-matters";

interface OrderHeaderProps {
  orderNo: string;
  orderDate: string;
  onPressPrint: () => void;
  printerConnected: boolean;
  transactionStatus: string | null;
  styles: any;
  themeStyles: Theme;
  refundAmount: number | null;
  isPrinting: boolean;
}

const OrderHeader = memo<OrderHeaderProps>(
  ({
    orderNo,
    orderDate,
    onPressPrint,
    printerConnected,
    styles,
    transactionStatus,
    themeStyles,
    refundAmount,
    isPrinting,
  }) => {
    return (
      <View style={styles.section}>
        <View style={styles.between}>
          <View style={{ flexDirection: "row", gap: s(8) }}>
            <ThemedText style={[styles.text, styles.bold]}>
              {orderNo}
            </ThemedText>
            {/* {!!transactionStatus && (
              <ThemedText
                style={[
                  styles.text,
                  styles.bold,
                  {
                    textTransform: "capitalize",
                    width: s(70),
                  },
                ]}
              >
                {transactionStatus} {!!refundAmount && `(${refundAmount})`}
              </ThemedText>
            )} */}
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <ThemedText style={[styles.text]}>{orderDate}</ThemedText>
            <Divider leftInset style={styles.hrDivider} />
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={onPressPrint}
              disabled={isPrinting}
              style={{ opacity: isPrinting ? 0.5 : 1 }}
            >
              <MaterialIcons
                name="print"
                size={common.commonIconSize}
                color={
                  printerConnected
                    ? styles.text.color
                    : themeStyles.colors.error
                }
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
);

export default OrderHeader;

OrderHeader.displayName = "OrderHeader";
