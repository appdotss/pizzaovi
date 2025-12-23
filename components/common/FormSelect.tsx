import { Theme } from "@/theme/ThemeProvider";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Menu, TextInput, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import common from "@/theme/common";

interface Option {
  label: string;
  value: string;
}

interface FormSelectProps {
  label: string;
  options: Option[];
  value: string;
  onSelect: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

const FormSelect = ({
  label,
  options,
  value,
  onSelect,
  error,
  required = false,
  disabled = false,
}: FormSelectProps) => {
  const theme = useTheme() as Theme;
  const styles = stylesCss(theme);
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const selectedOption = options.find((option) => option.value === value);
  const displayText = selectedOption ? selectedOption.label : "";

  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>
        {label} {required && <ThemedText style={styles.required}>*</ThemedText>}
      </ThemedText>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <TextInput
            value={displayText}
            mode="outlined"
            editable={false}
            style={styles.input}
            outlineStyle={styles.outline}
            contentStyle={styles.inputContent}
            placeholderTextColor={theme.colors.onSurfaceVariant}
            textColor={theme.colors.text}
            activeOutlineColor={theme.colors.secondary}
            outlineColor={error ? theme.colors.error : theme.colors.outline}
            right={
              <TextInput.Icon
                icon={() => (
                  <MaterialCommunityIcons
                    name="chevron-down"
                    size={24}
                    color={theme.colors.onSurfaceVariant}
                  />
                )}
                onPress={openMenu}
              />
            }
            onPressIn={openMenu}
            disabled={disabled}
          />
        }
        contentStyle={styles.menuContent}
      >
        {options.map((option) => (
          <Menu.Item
            key={option.value}
            onPress={() => {
              onSelect(option.value);
              closeMenu();
            }}
            title={option.label}
            titleStyle={[
              styles.menuItemText,
              option.value === value && styles.selectedItemText,
            ]}
            style={option.value === value ? styles.selectedItem : {}}
          />
        ))}
      </Menu>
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
      borderRadius: common?.borderRadius.input,
    },
    errorText: {
      color: theme.colors.error,
      fontSize: RFValue(10),
      fontFamily: "QuattrocentoSans_400Regular",
      marginTop: 2,
    },
    menuContent: {
      backgroundColor: theme.colors.surface,
      borderRadius: common?.borderRadius.input,
      marginTop: 4,
    },
    menuItemText: {
      fontSize: RFValue(14),
      fontFamily: "QuattrocentoSans_400Regular",
      color: theme.colors.text,
    },
    selectedItem: {
      backgroundColor: theme.colors.secondaryContainer,
    },
    selectedItemText: {
      fontFamily: "EBGaramond_600SemiBold",
      color: theme.colors.secondary,
    },
  });

export default FormSelect;
