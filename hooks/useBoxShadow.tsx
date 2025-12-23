import { useColorScheme } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";

const LightCardShadowStyle = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 1,
  shadowRadius: 5,
  elevation: RFValue(3),
  boxShadow: "0 2px 14px 0 #0000000f",
};
const DarkCardShadowStyle = {
  shadowColor: "#fff",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 1,
  shadowRadius: 5,
  elevation: RFValue(3),
  boxShadow: "0 2px 14px 0 rgba(255, 255, 255, 0.08)",
};
export default function useBoxShadow() {
  const colorScheme = useColorScheme();
  const style1 = {
    dark: DarkCardShadowStyle,
    light: LightCardShadowStyle,
  };
  const style2 = {
    dark: DarkCardShadowStyle,
    light: {},
  };
  const CardShadowStyle = style1[colorScheme ?? "light"];
  const homePageCardShadowStyle = style2[colorScheme ?? "light"];
  return { CardShadowStyle, homePageCardShadowStyle };
}
