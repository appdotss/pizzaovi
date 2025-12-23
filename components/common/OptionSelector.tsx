import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Divider, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { ms } from "react-native-size-matters";
import ThemedText from "../ThemedText";
import common from "@/theme/common";

export interface Option {
  id: string;
  label: string;
}

export interface OptionSelectorProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  title?: string;
  options: Option[];
  rules?: object;
  containerStyle?: object;
  titleStyle?: object;
  errorStyle?: object;
}

function OptionSelector<T extends FieldValues>({
  name,
  control,
  title,
  options,
  rules,
  containerStyle,
  titleStyle,
  errorStyle,
}: OptionSelectorProps<T>) {
  const { colors } = useTheme() as Theme;
  const styles = stylesCss(colors);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={[styles.container, containerStyle]}>
          {title && (
            <ThemedText style={[styles.sectionTitle, titleStyle]}>
              {title}
            </ThemedText>
          )}
          <View style={styles.optionsContainer}>
            {options?.map((option, index) => (
              <>
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionButton,
                    value === option.id && styles.activeOptionButton,
                  ]}
                  onPress={() => onChange(option.id)}
                >
                  <ThemedText
                    style={[
                      styles.optionText,
                      {
                        color:
                          value === option.id
                            ? colors.onSecondary
                            : colors.text,
                      },
                    ]}
                  >
                    {option.label}
                  </ThemedText>
                </TouchableOpacity>
                {options.length > 1 && index !== options.length - 1 && (
                  <Divider style={styles.divider} />
                )}
              </>
            ))}
          </View>
          {error && (
            <ThemedText style={[styles.errorText, errorStyle]}>
              {error.message?.toString()}
            </ThemedText>
          )}
        </View>
      )}
    />
  );
}

const stylesCss = (colors: Theme["colors"]) =>
  StyleSheet.create({
    container: {
      marginBottom: ms(10),
    },
    sectionTitle: {
      fontSize: RFValue(11),
      fontFamily: "EBGaramond_600SemiBold",
      color: colors.text,
      marginBottom: 15,
    },
    optionsContainer: {
      flexDirection: "row",
      borderWidth: 1,
      borderColor: colors.borderGray,
      borderRadius: common.borderRadius.card,
      overflow: "hidden",
    },
    optionButton: {
      flex: 1,
      paddingVertical: 12,
      alignItems: "center",
      backgroundColor: colors.lightGray,
    },
    activeOptionButton: {
      backgroundColor: colors.secondary,
    },
    optionText: {
      fontWeight: "500",
      fontFamily: "QuattrocentoSans_400Regular",
    },
    errorBorder: {
      borderColor: colors.error || "red",
    },
    errorText: {
      color: colors.error || "red",
      fontFamily: "QuattrocentoSans_400Regular",
      marginTop: 1,
      fontSize: RFValue(10),
    },
    divider: {
      backgroundColor: colors.borderGray,
      height: "100%",
      width: 1.5,
    },
  });

export default OptionSelector;
