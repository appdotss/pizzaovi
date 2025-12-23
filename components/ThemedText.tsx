import { Theme } from "@/theme/ThemeProvider";
import React, { ReactNode } from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";

interface VariantStyle {
  fontSize: number;
  fontFamily: string;
  textTransform?: TextStyle["textTransform"];
}

const VARIANTS: Record<string, VariantStyle> = {
  title: {
    fontSize: RFValue(24),
    fontFamily: "EBGaramond_800ExtraBold",
  },
  heading: {
    fontSize: RFValue(20),
    fontFamily: "EBGaramond_700Bold",
  },
  headingThin: {
    fontSize: RFValue(20),
    fontFamily: "EBGaramond_600SemiBold",
  },
  subheading: {
    fontSize: RFValue(18),
    fontFamily: "EBGaramond_500Medium",
  },
  body: {
    fontSize: RFValue(16),
    fontFamily: "QuattrocentoSans_400Regular",
  },
  default: {
    fontSize: RFValue(14),
    fontFamily: "QuattrocentoSans_700Bold",
  },
  caption: {
    fontSize: RFValue(12),
    fontFamily: "QuattrocentoSans_400Regular",
  },
  button: {
    fontSize: RFValue(14),
    fontFamily: "QuattrocentoSans_700Bold",
    textTransform: "uppercase",
  },
  overline: {
    fontSize: RFValue(10),
    fontFamily: "QuattrocentoSans_600SemiBold",
    textTransform: "uppercase",
  },
  label: {
    fontSize: RFValue(10),
    fontFamily: "QuattrocentoSans_400Regular",
  },
};

interface ThemedTextProps extends TextProps {
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
  color?: string;
}

const ThemedText: React.FC<ThemedTextProps> = ({
  variant = "default",
  style,
  children,
  color,
  ...props
}) => {
  const textStyle = VARIANTS[variant] || VARIANTS.body;
  const { colors } = useTheme() as Theme;
  const textColor = color || colors.text;
  return (
    <Text
      maxFontSizeMultiplier={1}
      style={[textStyle, { color: textColor }, style]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default ThemedText;
