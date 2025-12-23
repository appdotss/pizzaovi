import Skeleton from "@/components/common/Skeleton";
import { margin, padding, Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { s } from "react-native-size-matters";

interface OrderTabSkeletonProps {
  count?: number;
}

/**
 * A skeleton component specifically for order tabs loading state
 */
const OrderTabSkeleton: React.FC<OrderTabSkeletonProps> = ({ count = 3 }) => {
  const { colors } = useTheme() as Theme;

  const renderOrderItem = (index: number) => (
    <View
      key={index}
      style={[styles.orderItem, { backgroundColor: colors.card }]}
    >
      <View style={styles.orderHeader}>
        <Skeleton variant="text" width="60%" height={s(18)} />
        <Skeleton variant="text" width="25%" height={s(18)} />
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.orderInfo}>
          <Skeleton
            variant="text"
            width="40%"
            height={s(16)}
            style={{ marginBottom: s(8) }}
          />
          <Skeleton variant="text" width="70%" height={s(16)} />
        </View>

        <View style={styles.statusContainer}>
          <Skeleton variant="chip" width={s(80)} height={s(32)} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => renderOrderItem(index))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: padding.md,
  },
  orderItem: {
    marginBottom: margin.md,
    padding: padding.md,
    borderRadius: s(10),
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: margin.md,
  },
  orderDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderInfo: {
    flex: 1,
  },
  statusContainer: {
    alignItems: "flex-end",
  },
});

export default OrderTabSkeleton;
