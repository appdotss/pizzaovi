import { useTheme } from "react-native-paper";

export function useRefreshControlProps() {
  const { colors } = useTheme();
  return {
    colors: [colors.secondary],
    tintColor: colors.secondary,
    progressBackgroundColor: colors.background,
  };
}
