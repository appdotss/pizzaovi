import React from "react";
import { TouchableOpacity, View, ViewStyle } from "react-native";
import { useTheme } from "react-native-paper";
import { s } from "react-native-size-matters";
import { Theme } from "@/theme/ThemeProvider";

export interface CustomSwitchProps {
  value: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  size?: "small" | "medium" | "large";
  colors?: {
    activeTrack?: string;
    inactiveTrack?: string;
    activeThumb?: string;
    inactiveThumb?: string;
    disabledTrack?: string;
    disabledThumb?: string;
  };
  style?: ViewStyle;
  trackStyle?: ViewStyle;
  thumbStyle?: ViewStyle;
  activeOpacity?: number;
  elevation?: number;
  shadowColor?: string;
  shadowOffset?: { width: number; height: number };
  shadowOpacity?: number;
  shadowRadius?: number;
}

const CustomControlledSwitch: React.FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  disabled = false,
  size = "medium",
  colors: customColors,
  style,
  trackStyle,
  thumbStyle,
  activeOpacity = 0.7,
  elevation = 2,
  shadowColor = "#000",
  shadowOffset = { width: 0, height: 1 },
  shadowOpacity = 0.2,
  shadowRadius = 2,
}) => {
  const { colors: themeColors } = useTheme() as Theme;

  const sizeConfig = {
    small: { width: s(30), height: s(14), thumbSize: s(10), padding: s(2) },
    medium: { width: s(50), height: s(30), thumbSize: s(26), padding: s(2) },
    large: { width: s(60), height: s(36), thumbSize: s(32), padding: s(2) },
  };

  const { width, height, thumbSize, padding } = sizeConfig[size];

  const switchColors = {
    activeTrack: customColors?.activeTrack || themeColors.secondary,
    inactiveTrack: customColors?.inactiveTrack || themeColors.gray,
    activeThumb: customColors?.activeThumb || "#FFFFFF",
    inactiveThumb: customColors?.inactiveThumb || "#FFFFFF",
    disabledTrack: customColors?.disabledTrack || themeColors.gray + "80",
    disabledThumb: customColors?.disabledThumb || "#FFFFFF80",
  };

  const handlePress = () => {
    if (!disabled && onValueChange) {
      onValueChange(!value);
    }
  };

  const trackColor = disabled
    ? switchColors.disabledTrack
    : value
    ? switchColors.activeTrack
    : switchColors.inactiveTrack;

  const thumbColor = disabled
    ? switchColors.disabledThumb
    : value
    ? switchColors.activeThumb
    : switchColors.inactiveThumb;

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={disabled ? 1 : activeOpacity}
      style={[
        {
          width,
          height,
          borderRadius: height / 2,
          backgroundColor: trackColor,
          justifyContent: "center",
          paddingHorizontal: padding,
          opacity: disabled ? 0.6 : 1,
        },
        trackStyle,
        style,
      ]}
      disabled={disabled}
    >
      <View
        style={[
          {
            width: thumbSize,
            height: thumbSize,
            borderRadius: thumbSize / 2,
            backgroundColor: thumbColor,
            alignSelf: value ? "flex-end" : "flex-start",
            elevation,
            shadowColor,
            shadowOffset,
            shadowOpacity,
            shadowRadius,
          },
          thumbStyle,
        ]}
      />
    </TouchableOpacity>
  );
};

export default CustomControlledSwitch;

export const useControlledSwitch = (
  name: string,
  control: any,
  onPress?: (value: boolean) => void
) => {
  return {
    name,
    control,
    render: ({ field }: any) => ({
      value: field.value,
      onValueChange: (newValue: boolean) => {
        if (onPress) {
          onPress(newValue);
        } else {
          field.onChange(newValue);
        }
      },
    }),
  };
};
