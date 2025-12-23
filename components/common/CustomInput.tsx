import { Theme } from "@/theme/ThemeProvider";
import { spacing } from "@/utils/units";
import React, { ReactNode } from "react";
import {
  Control,
  Controller,
  FieldError,
  FieldValues,
  Path,
  RegisterOptions,
  ValidationRule,
} from "react-hook-form";
import { StyleProp, View, ViewStyle } from "react-native";
import { TextInput, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { verticalScale } from "react-native-size-matters";
import ThemedText from "../ThemedText";
import common from "@/theme/common";

type CustomValidationRules<T extends FieldValues> = Partial<{
  required: string | ValidationRule<boolean>;
  min: ValidationRule<number>;
  max: ValidationRule<number>;
  maxLength: ValidationRule<number>;
  minLength: ValidationRule<number>;
  pattern: ValidationRule<RegExp>;
  validate: (value: any) => boolean | string | Promise<boolean | string>;
  deps: Path<T> | Path<T>[];
}>;

interface CustomInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  icon?: ReactNode | string;
  errors?: FieldError;
  secureTextEntry?: boolean;
  rules?: CustomValidationRules<T>;
  label?: string;
  IsIconComponent?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export function CustomInput<T extends FieldValues>({
  control,
  name,
  placeholder,
  keyboardType = "default",
  icon,
  errors,
  secureTextEntry = false,
  rules,
  label,
  IsIconComponent = false,
  containerStyle,
}: CustomInputProps<T>) {
  const { colors } = useTheme() as Theme;

  return (
    <Controller
      control={control}
      name={name}
      rules={rules as RegisterOptions<T, Path<T>>}
      render={({ field: { onChange, onBlur, value } }) => (
        <View
          style={[
            {
              marginBottom: spacing.md,
            },
            containerStyle,
          ]}
        >
          <TextInput
            testID={`${name}-input`}
            label={
              label && (
                <ThemedText
                  style={{ color: colors.gray, fontSize: RFValue(14) }}
                >
                  {label}
                </ThemedText>
              )
            }
            theme={{
              colors: {
                primary: colors.primary,
                text: colors.text,
              },
            }}
            placeholder={placeholder}
            placeholderTextColor={colors.gray}
            keyboardType={keyboardType}
            // activeOutlineColor={colors.secondary}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={secureTextEntry}
            left={
              IsIconComponent ? (
                <TextInput.Icon
                  icon={() => icon}
                  color={colors.gray}
                  size={RFValue(20)}
                />
              ) : icon ? (
                <TextInput.Icon
                  icon={icon as string}
                  color={colors.gray}
                  size={RFValue(20)}
                />
              ) : undefined
            }
            mode="outlined"
            style={{
              backgroundColor: colors.input,
              color: colors.gray,
              height: verticalScale(38),
              fontSize: RFValue(12),
            }}
            outlineStyle={{
              borderRadius: common.borderRadius.input,
              borderWidth: 1,
              borderColor: "transparent",
            }}
          />
          {errors && (
            <ThemedText
              style={{
                marginTop: 1,
                color: colors.error,
                fontSize: RFValue(10),
              }}
            >
              {errors.message}
            </ThemedText>
          )}
        </View>
      )}
    />
  );
}
