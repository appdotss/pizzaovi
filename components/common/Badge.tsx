import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import useStatusConfig, {
  OrderStatus,
  orderStatusLabels,
} from "../../hooks/useStatusConfig";
import common from "@/theme/common";

type BadgeProps = {
  stats?: number;
  status: OrderStatus;
  variant?: "default" | "text";
  containerStyle?: StyleProp<ViewStyle>;
  text?: string;
  statsPosition?: "left" | "right";
  showStats?: boolean;
};

export default function Badge({
  stats,
  status,
  variant = "default",
  text,
  containerStyle,
  statsPosition = "left",
  showStats = false,
}: BadgeProps) {
  const { colors } = useTheme() as Theme;
  const styles = getStyles(colors, variant);
  const { getStatusColor } = useStatusConfig();
  const statsValue = stats && stats > 99 ? "99+" : stats;
  const statusColor = getStatusColor(status);

  return (
    <View style={styles.statItem}>
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: statusColor.bg, borderColor: statusColor.border },
          containerStyle,
        ]}
      >
        {statsPosition === "left" && showStats && (
          <ThemedText style={styles.statValue}>{`${statsValue}`}</ThemedText>
        )}
        <ThemedText style={styles.statusText}>
          {text ?? orderStatusLabels[status]}
        </ThemedText>
        {statsPosition === "right" && showStats && (
          <ThemedText style={styles.statValue}>{`${statsValue}`}</ThemedText>
        )}
      </View>
    </View>
  );
}

const getStyles = (colors: Theme["colors"], variant: "default" | "text") =>
  StyleSheet.create({
    statItem: {},
    statValue: {
      textAlign: "center",
      fontFamily: "EBGaramond_600SemiBold",
      fontSize: RFValue(10),
      color: colors.black,
    },
    statusBadge: {
      maxWidth: RFValue(70),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: common.borderRadius.badge,
    },
    statusText: {
      fontSize: RFValue(10),
      fontFamily: "QuattrocentoSans_400Regular",
      textTransform: "capitalize",
      textAlign: "center",
      color: colors.black,
    },
  });
