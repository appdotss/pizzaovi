import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { TextInput as PaperTextInput, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import { Theme } from "@/theme/ThemeProvider";
import common from "@/theme/common";
interface FormInputProps {
  control: any;
  name: string;
  label?: string;
  placeholder?: string;
  rules?: object;
  defaultValue?: string;
  error?: string | undefined;
  required?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  control,
  name,
  label,
  placeholder,
  rules = {},
  defaultValue = "",
  error,
  leftIcon,
  rightIcon,
  isPassword = false,
}) => {
  const { colors } = useTheme() as Theme;
  const styles = stylesFactory(colors);
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}
      <View style={styles.inputContainer}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <Controller
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[
                styles.input,
                error ? styles.errorBorder : styles.normalBorder,
                leftIcon ? styles.inputWithIcon : {},
              ]}
              placeholder={placeholder}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              secureTextEntry={isPassword && !isPasswordVisible}
            />
          )}
          name={name}
          rules={rules}
          defaultValue={defaultValue}
        />
        {isPassword ? (
          <TouchableOpacity
            onPress={() => setPasswordVisible(!isPasswordVisible)}
            style={styles.icon}
          >
            <PaperTextInput.Icon
              icon={isPasswordVisible ? "eye-off" : "eye"}
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>
        ) : (
          rightIcon && <View style={styles.icon}>{rightIcon}</View>
        )}
      </View>
      {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
    </View>
  );
};

export default FormInput;

const stylesFactory = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    label: {
      marginBottom: 4,
      fontSize: RFValue(14),
      color: colors.text,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      position: "relative",
    },
    input: {
      flex: 1,
      padding: 10,
      fontSize: RFValue(16),
      backgroundColor: colors.background,
      borderRadius: common.borderRadius.input,
    },
    inputWithIcon: {
      paddingLeft: 40,
    },
    icon: {
      position: "absolute",
      right: 32,
      top: 12,
    },
    leftIcon: {
      position: "absolute",
      left: 32,
    },
    normalBorder: {
      borderWidth: 1,
    },
    errorBorder: {
      borderColor: colors.error,
      borderWidth: 1,
    },
    errorText: {
      marginTop: 4,
      fontSize: RFValue(12),
      color: colors.error,
    },
  });
