import Header from "@/components/common/Header";
import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import PrinterSelectionEpson from "@/components/printer/selection/PrinterSelectionEpson";
import PrinterSelectionGoodcom from "@/components/printer/selection/PrinterSelectionGoodcom";
import PrinterSelectionStar from "@/components/printer/selection/PrinterSelectionStar";
import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

export default function PrinterPage() {
  const router = useRouter();
  const { colors } = useTheme() as Theme;

  return (
    <SafeAreaWrapper>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Header
          titlePosition="center"
          title="Select Printer Brand"
          leftIcon={{
            icon: (
              <Ionicons
                name="chevron-back"
                size={common.headerIconSize}
                color={colors.navGray}
              />
            ),
            onPress: () => router.back(),
          }}
          containerStyle={{ backgroundColor: "transparent" }}
        />

        <View style={styles.container}>
          <PrinterSelectionGoodcom />
          <PrinterSelectionStar />
          <PrinterSelectionEpson />
        </View>
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    gap: 20,
  },
});
