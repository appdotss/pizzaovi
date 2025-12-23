import { useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MD3LightTheme, MD3DarkTheme, PaperProvider } from "react-native-paper";

const LightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#f95738",
    white: "rgba(255, 255, 255, 1)",
    activePrimary: "#e63615",
    secondary: "#000000",
    activeSecondary: "rgba(22, 22, 22, 1)",
    background: "#f9f9f9",
    surface: "rgba(248, 248, 248, 1)",
    text: "rgba(39, 39, 39, 1)",
    error: "rgba(216, 0, 10, 1)",
    success: "#32CD32",
    warning: "rgba(255, 156, 0, 1)",
    blue: "rgba(25, 23, 228, 1)",
    card: "rgba(251, 251, 251, 1)",
    input: "#f2f2f2",
    skeleton: "rgba(240, 240, 240, 1)",
    cardWhite: "rgba(255, 255, 255, 1)",
    outline: "rgba(200, 200, 200, 1)",
    disabled: "rgba(220, 220, 220, 1)",
    border: "rgba(237, 237, 237, 1)",
    gray: "rgba(160, 160, 160, 1)",
    onGray: "rgba(21, 21, 21, 1)",
    lightGray: "rgba(248, 248, 248, 1)",
    navGray: "#808080",
    darkGray: "rgba(85, 85, 85, 1)",
    black: "rgba(0, 0, 0, 1)",
    active: "rgba(39, 39, 39, 1)",
    reverseSecondary: "rgba(39, 39, 39, 1)",
    tableCard: "rgba(248, 248, 248, 1)",
    lightGreen: "rgba(235, 255, 236, 1)",
    disable: "rgba(39, 39, 39, 0.7)",
    tabbar: "rgba(255, 255, 255, 1)",
    divider: "rgba(220, 220, 220, 1)",
    onError: "rgba(216, 0, 10, 1)",
    borderGray: "rgba(237, 237, 237, 1)",
  },
};
const DarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#f95738",
    activePrimary: "#e63615",
    secondary: "rgba(255, 255, 255, 1)",
    activeSecondary: "rgba(255, 255, 255, 0.5)",
    onSecondary: "rgba(21, 21, 21, 1)",
    reverseSecondary: "rgba(255, 255, 255, 1)",
    background: "#272727",
    surface: "rgba(85, 85, 85, 1)",
    white: "rgba(255, 255, 255, 1)",
    text: "rgba(248, 248, 248, 1)",
    placeholder: "rgba(85, 85, 85, 1)",
    error: "rgba(216, 0, 10, 1)",
    success: "#32CD32",
    warning: "rgba(255, 156, 0, 1)",
    blue: "rgba(25, 23, 228, 1)",
    card: "rgba(28, 28, 28, 1)",
    input: "rgba(28, 28, 28, 1)",
    skeleton: "rgba(38, 38, 38, 1)",
    cardWhite: "rgba(28, 28, 28, 1)",
    outline: "rgba(200, 200, 200, 1)",
    disabled: "rgba(220, 220, 220, 1)",
    border: "rgba(52, 52, 52, 1)",
    darkGray: "rgba(248, 248, 248, 1)",
    navGray: "#808080",
    gray: "rgba(160, 160, 160, 1)",
    onGray: "rgba(21, 21, 21, 1)",
    lightGray: "rgba(221, 221, 221, 1)",
    black: "rgba(0, 0, 0, 1)",
    active: "rgba(0, 250, 154, 1)",
    tableCard: "rgba(21, 21, 21, 1)",
    lightGreen: "rgba(21, 21, 21, 1)",
    disable: "rgba(255, 255, 255, 0.6)",
    tabbar: "rgba(29, 29, 29, 1)",
    divider: "rgba(255, 255, 255, 0.15)",
    onError: "rgba(255, 255, 255, 1)",
    borderGray: "rgba(28, 28, 28, 1)",
  },
};
export const borderRadius = {
  sm: 4,
  md: 6,
  lg: 12,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
};
export const padding = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
};
export const margin = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
};
export { LightTheme, DarkTheme };
export type Theme = typeof LightTheme;
export default function AppThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const colorScheme = useColorScheme();
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={colorScheme === "dark" ? DarkTheme : LightTheme}>
        {children}
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
