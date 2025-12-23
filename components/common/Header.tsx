import common from "@/theme/common";
import { Theme } from "@/theme/ThemeProvider";
import React, { ReactNode } from "react";
import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { ms } from "react-native-size-matters";
import ThemedText from "../ThemedText";

interface HeaderProps {
  title: string | ReactNode;
  isTitleComponent?: boolean;
  subtitle?: string;
  leftIcon?: {
    icon: ReactNode;
    onPress: () => void;
    size?: number;
    color?: string;
    style?: ViewStyle;
    props?: TouchableOpacityProps;
  };
  rightIcon?: {
    icon: ReactNode;
    onPress: () => void;
    size?: number;
    color?: string;
    style?: ViewStyle;
    props?: TouchableOpacityProps;
  };
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  containerStyle?: ViewStyle;
  titlePosition?: "left" | "center" | "top-left";
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  titleStyle,
  subtitleStyle,
  containerStyle,
  titlePosition = "left",
  isTitleComponent,
}) => {
  const theme = useTheme() as Theme;
  const styles = stylesCss({ colors: theme.colors, titlePosition });

  const shouldCenterTitle =
    titlePosition === "center" && (leftIcon || rightIcon);

  return (
    <View
      style={[
        styles.header,
        containerStyle,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <View style={[styles.headerWrapper]}>
        {leftIcon ? (
          <TouchableOpacity
            testID="left-btn"
            onPress={leftIcon.onPress}
            activeOpacity={0.5}
            style={[styles.iconWrapper, leftIcon.style]}
            {...leftIcon.props}
          >
            {leftIcon.icon}
          </TouchableOpacity>
        ) : (
          <View style={styles.iconPlaceholder} />
        )}

        {titlePosition === "top-left" && (
          <ThemedText style={[styles.title, titleStyle, styles.topLeftTitle]}>
            {title}
          </ThemedText>
        )}

        {shouldCenterTitle && (
          <View style={styles.centeredTitleContainer}>
            <ThemedText
              style={[styles.title, titleStyle, styles.centeredTitle]}
            >
              {title}
            </ThemedText>
          </View>
        )}

        {rightIcon ? (
          <TouchableOpacity
            testID="right-btn"
            onPress={rightIcon.onPress}
            activeOpacity={0.5}
            style={[styles.iconWrapper, rightIcon.style]}
            {...rightIcon.props}
          >
            {rightIcon.icon}
          </TouchableOpacity>
        ) : (
          <View style={styles.iconPlaceholder} />
        )}
      </View>

      {titlePosition === "left" &&
        (isTitleComponent ? (
          title
        ) : (
          <ThemedText style={[styles.title, titleStyle, { marginTop: 10 }]}>
            {title}
          </ThemedText>
        ))}

      {subtitle && (
        <ThemedText style={[styles.subtitle, subtitleStyle]}>
          {subtitle}
        </ThemedText>
      )}
    </View>
  );
};

const stylesCss = ({
  colors,
  titlePosition,
}: {
  colors: Theme["colors"];
  titlePosition: "left" | "center" | "top-left";
}) =>
  StyleSheet.create({
    header: {
      paddingHorizontal: common.pageSpacing,
      padding: common.pageSpacing,
    },
    headerWrapper: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      position: "relative",
    },
    iconWrapper: {
      borderWidth: 1,
      borderColor: colors.text,
      borderRadius: common.borderRadius.iconButton,
      alignItems: "center",
      justifyContent: "center",
      width: ms(28),
      height: ms(28),
    },
    iconPlaceholder: {
      width: ms(28),
      height: ms(28),
    },
    title: {
      fontSize: RFValue(16),
      fontFamily: "EBGaramond_700Bold",
      color: colors.text,
      textTransform: "capitalize",
    },
    topLeftTitle: {
      flex: 1,
      marginLeft: 10,
    },
    centeredTitleContainer: {
      position: "absolute",
      left: 0,
      right: 0,
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
    },
    centeredTitle: {
      textAlign: "center",
    },
    subtitle: {
      fontSize: RFValue(12),
      color: colors.gray,
    },
  });

export default Header;
