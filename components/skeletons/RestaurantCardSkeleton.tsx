import Skeleton from "@/components/common/Skeleton";
import { margin, padding, Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { s } from "react-native-size-matters";

interface RestaurantCardSkeletonProps {
  count?: number;
}

/**
 * A skeleton component specifically for restaurant cards loading state
 */
const RestaurantCardSkeleton: React.FC<RestaurantCardSkeletonProps> = ({
  count = 3,
}) => {
  const { colors } = useTheme() as Theme;

  const renderRestaurantCard = (index: number) => (
    <View
      key={index}
      style={[styles.cardContainer, { backgroundColor: colors.card }]}
    >
      {/* Restaurant image */}
      <Skeleton
        variant="rectangle"
        width="100%"
        height={s(120)}
        borderRadius={s(8)}
        style={{ marginBottom: s(12) }}
      />

      {/* Restaurant name */}
      <Skeleton
        variant="text"
        width="70%"
        height={s(20)}
        style={{ marginBottom: s(8) }}
      />

      {/* Restaurant details */}
      <View style={styles.detailsRow}>
        <Skeleton variant="text" width="40%" height={s(16)} />

        <Skeleton variant="text" width="30%" height={s(16)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) =>
        renderRestaurantCard(index)
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: padding.md,
  },
  cardContainer: {
    marginBottom: margin.lg,
    padding: padding.md,
    borderRadius: s(10),
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: s(8),
  },
});

export default RestaurantCardSkeleton;
