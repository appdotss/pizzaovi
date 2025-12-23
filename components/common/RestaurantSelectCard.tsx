import { Theme } from "@/theme/ThemeProvider";
import { Restaurant } from "@/types/restaurant";
import React, { useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import BouncyCheckbox, {
  BouncyCheckboxHandle,
} from "react-native-bouncy-checkbox";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import SectionCardWrapper from "./SectionCardWrapper";

interface RestaurantSelectCardProps extends Restaurant {
  onChangeRestaurantSelect: (id: string) => void;
  configuredRestaurants?: string[];
}

export default function RestaurantSelectCard({
  name,
  address,
  uuid = "",
  onChangeRestaurantSelect,
  configuredRestaurants,
}: RestaurantSelectCardProps) {
  const theme = useTheme() as Theme;
  const { colors } = theme;
  const styles = stylesCss(theme);
  const bouncyCheckboxRef = useRef<BouncyCheckboxHandle | null>(null);

  const handlePressTab = () => {
    if (bouncyCheckboxRef.current) {
      bouncyCheckboxRef.current?.onCheckboxPress();
    }
  };

  return (
    <Pressable onPress={handlePressTab}>
      <SectionCardWrapper
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            flex: 1,
          }}
        >
          <ThemedText
            style={{
              color: colors.text,
              fontSize: RFValue(14),
              lineHeight: RFValue(18),
              fontFamily: "EBGaramond_600SemiBold",
            }}
          >
            {name}
          </ThemedText>
          <ThemedText
            style={{
              color: colors.gray,
              fontSize: RFValue(12),
              lineHeight: RFValue(16),
            }}
          >
            {address}
          </ThemedText>
        </View>

        <View style={styles.checkboxContainer}>
          <BouncyCheckbox
            ref={bouncyCheckboxRef}
            size={RFValue(20)}
            isChecked={configuredRestaurants?.includes(uuid)}
            fillColor={colors.primary}
            focusable
            unFillColor={colors.card}
            innerIconStyle={{ borderWidth: 2 }}
            iconStyle={{ borderColor: colors.text }}
            onPress={() => onChangeRestaurantSelect(uuid)}
            style={{
              width: "65%",
            }}
          />
        </View>
      </SectionCardWrapper>
    </Pressable>
  );
}

const stylesCss = ({ colors }: Theme) =>
  StyleSheet.create({
    checkboxContainer: {
      justifyContent: "center",
      alignItems: "flex-end",
    },
  });
