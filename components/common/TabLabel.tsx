import { Theme } from "@/theme/ThemeProvider";
import React from "react";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
interface TabLabelProps {
  title: string;
  focused: boolean;
  color: string;
}

const TabLabel: React.FC<TabLabelProps> = ({ title, focused, color }) => {
  const { colors } = useTheme() as Theme;

  return (
    <ThemedText
      style={{
        color: focused ? colors.text : color,
        width: "100%",
        marginLeft: RFValue(2),
        textAlign: "center",
        fontSize: RFValue(10),
        fontFamily: "EBGaramond_700Bold",
        textTransform: "capitalize",
      }}
    >
      {title}
    </ThemedText>
  );
};

export default TabLabel;
