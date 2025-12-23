import Skeleton from "@/components/common/Skeleton";
import React from "react";
import { StyleSheet, View } from "react-native";
import { s } from "react-native-size-matters";

interface ChipsSkeletonProps {
  count?: number;
  chipWidth?: number;
  chipHeight?: number;
}

const ChipsSkeleton: React.FC<ChipsSkeletonProps> = ({
  count = 5,
  chipWidth = s(80),
  chipHeight = s(32),
}) => {
  return (
    <View style={styles.container}>
      <Skeleton
        variant="chip"
        width={chipWidth}
        height={chipHeight}
        count={count}
        horizontal
        gap={s(12)}
        shimmerEnabled
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: s(8),
  },
});

export default ChipsSkeleton;
