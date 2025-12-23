import { StyleSheet } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { vs } from "react-native-size-matters";
import { spacing } from "@/utils/units";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";

export const stylesCss = ({ colors }: Theme) =>
  StyleSheet.create({
    between: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    wrapper: {
      paddingHorizontal: spacing.sm,
      paddingVertical: vs(4),
    },
    section: {
      paddingVertical: vs(4),
    },
    infoRow: {
      flexDirection: "row",
      marginTop: vs(4),
    },
    dialogText: {
      color: colors.text,
      fontSize: RFValue(16),
      fontFamily: "EBGaramond_600SemiBold",
    },
    text: {
      color: colors.text,
      fontSize: RFValue(12),
      fontFamily: "QuattrocentoSans_400Regular",
    },
    textXl: {
      color: colors.text,
      fontSize: RFValue(14),
      fontFamily: "EBGaramond_600SemiBold",
    },
    bold: {
      fontFamily: "QuattrocentoSans_700Bold",
    },
    icon: {
      width: 20,
      height: 20,
    },
    hrDivider: {
      height: 20,
      width: 1,
      backgroundColor: colors.divider,
      padding: 0,
      marginHorizontal: 9,
    },
    divider: {
      marginVertical: vs(1),
      height: 1,
      backgroundColor: colors.divider,
    },
    btn: {
      flex: 1,
      padding: 10,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
    dialog: {
      backgroundColor: colors.card,
      borderRadius: common.borderRadius.card,
      padding: 16,
    },
  });
