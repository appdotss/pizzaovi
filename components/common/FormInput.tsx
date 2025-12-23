import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { StyleSheet, View } from "react-native";
import { TextInput, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import common from "@/theme/common";

interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  multiline?: boolean;
  numberOfLines?: number;
  required?: boolean;
  disabled?: boolean;
  right?: React.ReactNode;
}

const FormInput = ({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  secureTextEntry,
  keyboardType = "default",
  multiline = false,
  numberOfLines = 1,
  required = false,
  disabled = false,
  right,
}: FormInputProps) => {
  const theme = useTheme() as Theme;
  const styles = stylesCss(theme);

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>
        {label} {required && <ThemedText style={styles.required}>*</ThemedText>}
      </ThemedText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        disabled={disabled}
        mode="outlined"
        style={[
          styles.input,
          multiline && { height: numberOfLines * 24 },
          error ? styles.inputError : {},
        ]}
        outlineStyle={styles.outline}
        contentStyle={styles.inputContent}
        placeholderTextColor={theme.colors.onSurfaceVariant}
        textColor={theme.colors.text}
        activeOutlineColor={theme.colors.secondary}
        outlineColor={error ? theme.colors.error : theme.colors.outline}
        right={right}
      />
      {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
    </View>
  );
};

const stylesCss = (theme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: 4,
    },
    label: {
      fontSize: RFValue(12),
      fontFamily: "EBGaramond_600SemiBold",
      color: theme.colors.text,
      marginBottom: 4,
    },
    required: {
      color: theme.colors.error,
    },
    input: {
      backgroundColor: theme.colors.background,
      fontSize: RFValue(14),
      fontFamily: "QuattrocentoSans_400Regular",
    },
    inputContent: {
      paddingVertical: 8,
    },
    outline: {
      borderRadius: common.borderRadius.input,
    },
    inputError: {
      borderColor: theme.colors.error,
    },
    errorText: {
      color: theme.colors.error,
      fontSize: RFValue(10),
      fontFamily: "QuattrocentoSans_400Regular",
      marginTop: 2,
    },
  });

export default FormInput;
