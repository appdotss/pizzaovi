import { useColorScheme } from "react-native";

const useColorMode = () => {
  const colorScheme = useColorScheme();

  return (lightColor: string, darkColor: string) => {
    return colorScheme === "dark" ? darkColor : lightColor;
  };
};

export default useColorMode;
