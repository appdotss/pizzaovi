import { Theme } from "@/theme/ThemeProvider";
import React, { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { Menu, TouchableRipple, useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { ms } from "react-native-size-matters";
import ThemedText from "../ThemedText";
import common from "@/theme/common";

export interface MenuItem {
  id: string;
  label: string;
}

export interface MenuSelectorProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  title?: string;
  items: MenuItem[];
  rules?: object;
  containerStyle?: object;
  titleStyle?: object;
  errorStyle?: object;
  placeholder?: string;
  contentStyle?: object;
}

function MenuSelector<T extends FieldValues>({
  name,
  control,
  title,
  items,
  rules,
  containerStyle,
  titleStyle,
  errorStyle,
  placeholder = "Select an option",
  contentStyle,
}: MenuSelectorProps<T>) {
  const { colors } = useTheme() as Theme;
  const styles = stylesCss(colors);
  const [visible, setVisible] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const openMenu = () => setVisible(true);
        const closeMenu = () => setVisible(false);

        // Find the selected item label
        const selectedItem = items.find((item) => item.id === value);

        return (
          <View style={[styles.container, containerStyle]}>
            {title && (
              <ThemedText style={[styles.sectionTitle, titleStyle]}>
                {title}
              </ThemedText>
            )}

            <Menu
              visible={visible}
              onDismiss={closeMenu}
              anchor={
                <TouchableRipple
                  borderless
                  onPress={openMenu}
                  style={[styles.menuAnchor]}
                >
                  <View>
                    <ThemedText
                      style={[
                        styles.menuText,
                        !selectedItem && styles.placeholderText,
                      ]}
                    >
                      {selectedItem ? selectedItem.label : placeholder}
                    </ThemedText>
                  </View>
                </TouchableRipple>
              }
              contentStyle={[styles.menuContent, contentStyle]}
            >
              {items.map((item) => (
                <Menu.Item
                  key={item.id}
                  onPress={() => {
                    onChange(item.id);
                    closeMenu();
                  }}
                  title={item.label}
                  titleStyle={[
                    styles.menuItemText,
                    value === item.id && styles.selectedMenuItemText,
                  ]}
                />
              ))}
            </Menu>

            {error && (
              <ThemedText style={[styles.errorText, errorStyle]}>
                {error.message?.toString()}
              </ThemedText>
            )}
          </View>
        );
      }}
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
    menuAnchor: {
      borderRadius: common.borderRadius.chip,
      borderWidth: 1,
      borderColor: colors.gray,
      backgroundColor: colors.card,
      padding: RFValue(10),
      justifyContent: "center",
    },
    menuText: {
      fontSize: RFValue(12),
      marginLeft: RFValue(5),
      color: colors.text,
    },
    placeholderText: {
      color: colors.gray,
    },
    menuContent: {
      backgroundColor: colors.card,
      borderRadius: common.borderRadius.badge,
      marginTop: 5,
    },
    menuItemText: {
      fontSize: RFValue(12),
      color: colors.text,
    },
    selectedMenuItemText: {
      color: colors.secondary,
      fontWeight: "bold",
    },
    errorBorder: {
      borderColor: colors.error || "red",
    },
    errorText: {
      color: colors.error || "red",
      fontFamily: "QuattrocentoSans_400Regular",
      marginTop: 5,
      fontSize: RFValue(10),
    },
  });

export default MenuSelector;
