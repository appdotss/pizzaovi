import { Theme } from "@/theme/ThemeProvider";
import common from "@/theme/common";
import { spacing } from "@/utils/units";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { TouchableRipple, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { s } from "react-native-size-matters";
import ThemedText from "../ThemedText";

interface HorizontalTabProps<T> {
  data: T[];
  selectedId: string | number | "all";
  onSelect: (id: string | number | "all") => void;
  keyExtractor: (item: T) => string | number;
  labelExtractor: (item: T) => string;
  activeColor?: string;
  inactiveColor?: string;
  allSelected?: boolean;
}

const CustomChips = <T,>({
  data = [],
  selectedId,
  onSelect,
  keyExtractor,
  labelExtractor,
  allSelected = true,
}: HorizontalTabProps<T>) => {
  const { colors } = useTheme() as Theme;
  const styles = stylesCss(colors);

  const handleSelect = (id: string | number | "all") => {
    onSelect(id);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {allSelected && (
        <TouchableRipple
          key="all"
          onPress={() => handleSelect("all")}
          style={[
            styles.tab,
            selectedId === "all" && {
              backgroundColor: colors.background,
              borderColor: colors.secondary,
            },
          ]}
          borderless
        >
          <View style={styles.tabContent}>
            <ThemedText
              style={[
                styles.tabText,
                selectedId === "all" && {
                  color: colors.text,
                },
              ]}
            >
              All
            </ThemedText>
          </View>
        </TouchableRipple>
      )}
      {data.map((item, index) => {
        const isSelected = selectedId === keyExtractor(item);
        return (
          <TouchableRipple
            testID={`order-tab-${index}.0`}
            key={keyExtractor(item)}
            onPress={() => handleSelect(keyExtractor(item))}
            style={[
              styles.tab,
              isSelected && {
                backgroundColor: colors.background,
                borderColor: colors.secondary,
              },
            ]}
            borderless
          >
            <View style={styles.tabContent}>
              <ThemedText
                style={[
                  styles.tabText,
                  isSelected && {
                    color: colors.text,
                  },
                ]}
              >
                {labelExtractor(item)}
              </ThemedText>
            </View>
          </TouchableRipple>
        );
      })}
    </ScrollView>
  );
};

const stylesCss = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {},
    tab: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      marginRight: s(6),
      borderRadius: common?.borderRadius.chip,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.surfaceVariant,
    },
    tabContent: {
      justifyContent: "center",
      alignItems: "center",
    },
    tabText: {
      fontSize: RFValue(12),
      fontFamily: "QuattrocentoSans_400Regular",
      color: colors.text,
    },
  });

export default CustomChips;
