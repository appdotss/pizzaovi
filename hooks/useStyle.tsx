import { useColorScheme } from "react-native";

const LightCardStyle = {
  borderWidth: 1,
  borderColor: "rgba(239, 239, 239, 1)",
};
const DarkCardStyle = {};

export default function useStyle() {
  const colorScheme = useColorScheme();
  const style1 = {
    dark: DarkCardStyle,
    light: LightCardStyle,
  };

  const CardStyle = style1[colorScheme ?? "light"];
  return { CardStyle };
}
