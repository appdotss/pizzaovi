import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import React, { ReactNode } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";
import { useTheme } from "react-native-paper";
import { ms } from "react-native-size-matters";

interface IconButtonProps extends TouchableOpacityProps {
  icon: ReactNode;
  size?: number;
  color?: string;
  buttonSize?: number;
  style?: ViewStyle;
}

const IconButton: React.FC<IconButtonProps> = ({
  onPress,
  icon: Icon,
  size = 13,
  color = "#000",
  buttonSize = 32,
  style,
  ...rest
}) => {
  const { colors } = useTheme<Theme>();
  const styles = stylesCss(colors);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.iconWrapper,
        {
          width: ms(buttonSize),
          height: ms(buttonSize),
          borderRadius: common.borderRadius.iconButton,
        },
        style,
      ]}
      {...rest}
    >
      {Icon}
    </TouchableOpacity>
  );
};

const stylesCss = (colors: Theme["colors"]) =>
  StyleSheet.create({
    iconWrapper: {
      borderWidth: 1,
      borderColor: colors.text,
      borderRadius: common.borderRadius.iconButton,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
    },
  });

export default IconButton;
