import { Theme } from "@/theme/ThemeProvider";
import React, { useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import BouncyCheckbox, {
  BouncyCheckboxHandle,
} from "react-native-bouncy-checkbox";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import SectionCardWrapper from "./SectionCardWrapper";
interface RestaurantSelectCardProps {
  onChangeLanguageSelect: (id: string) => void;
  configuredLanguages?: string;
  name: string;
  language_id: string;
}
export default function LanguageCard({
  name,
  language_id,
  onChangeLanguageSelect,
  configuredLanguages,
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
        <View style={{ flex: 1 }}>
          <ThemedText
            style={{
              color: colors.text,
              fontSize: RFValue(12),
              lineHeight: RFValue(16),
              fontFamily: "EBGaramond_600SemiBold",
            }}
          >
            {name}
          </ThemedText>
        </View>

        <View style={styles.checkboxContainer}>
          <BouncyCheckbox
            ref={bouncyCheckboxRef}
            isChecked={configuredLanguages === language_id}
            size={RFValue(20)}
            fillColor={colors.primary}
            focusable
            unFillColor={colors.card}
            iconStyle={{ borderColor: colors.text }}
            innerIconStyle={{ borderWidth: 2 }}
            onPress={() => onChangeLanguageSelect(language_id)}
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
    checkbox: {
      borderRadius: "50%",
      borderWidth: 2,
      padding: 4,
    },

    checkboxContainer: {
      justifyContent: "center",
      alignItems: "flex-end",
    },
  });
