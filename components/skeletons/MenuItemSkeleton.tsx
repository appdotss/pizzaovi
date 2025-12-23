import Skeleton from "@/components/common/Skeleton";
import { margin, padding, Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { s } from "react-native-size-matters";

interface MenuItemSkeletonProps {
  count?: number;
}

/**
 * A skeleton component specifically for menu items loading state
 */
const MenuItemSkeleton: React.FC<MenuItemSkeletonProps> = ({ count = 5 }) => {
  const { colors } = useTheme() as Theme;

  const renderMenuItem = (index: number) => (
    <View
      key={index}
      style={[styles.itemContainer, { backgroundColor: colors.card }]}
    >
      <View style={styles.contentRow}>
        {/* Image placeholder */}
        <Skeleton
          variant="text"
          width={s(60)}
          height={s(20)}
          borderRadius={6}
          shimmerEnabled
        />

        <View style={styles.textContent}>
          {/* Title */}
          <Skeleton
            variant="text"
            width="80%"
            height={s(18)}
            style={{ marginBottom: s(8) }}
          />

          {/* Description */}
          <Skeleton
            variant="text"
            width="60%"
            height={s(14)}
            style={{ marginBottom: s(12) }}
          />

          {/* Price */}
          <Skeleton variant="text" width={s(60)} height={s(16)} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => renderMenuItem(index))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemContainer: {
    marginBottom: margin.md,
    padding: padding.md,
    borderRadius: s(10),
  },
  contentRow: {
    flexDirection: "row",
  },
  textContent: {
    flex: 1,
    marginLeft: margin.md,
    justifyContent: "center",
  },
});

export default MenuItemSkeleton;
