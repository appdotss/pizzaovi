import ThemedText from "@/components/ThemedText";
import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

interface PrinterOptionCardProps {
  title: string;
  subtitle: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  warningMessage?: string;
  isSupported?: boolean;
}

export default function PrinterOptionCard({
  title,
  subtitle,
  onPress,
  disabled = false,
  style,
  warningMessage,
  isSupported = true,
}: PrinterOptionCardProps) {
  const { colors } = useTheme() as Theme;

  const borderColor =
    !isSupported && warningMessage ? colors.error : colors.navGray;

  return (
    <>
      <TouchableOpacity
        style={[
          styles.brandButton,
          { borderColor },
          disabled && styles.disabledButton,
          style,
        ]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <ThemedText
          style={[
            styles.brandText,
            { color: disabled ? colors.gray : colors.text },
          ]}
        >
          {title}
        </ThemedText>
        <ThemedText
          style={[
            styles.subText,
            { color: disabled ? colors.gray : colors.navGray },
          ]}
        >
          {subtitle}
        </ThemedText>
      </TouchableOpacity>
      {warningMessage && (
        <ThemedText style={[styles.warningText, { color: colors.error }]}>
          {warningMessage}
        </ThemedText>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  brandButton: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 150,
    width: "100%",
  },
  disabledButton: {
    opacity: 0.5,
  },
  brandText: {
    fontSize: RFValue(20),
    fontWeight: "bold",
    marginBottom: 8,
  },
  subText: {
    fontSize: RFValue(14),
  },
  warningText: {
    fontSize: RFValue(12),
    textAlign: "center",
    marginTop: 8,
  },
});
