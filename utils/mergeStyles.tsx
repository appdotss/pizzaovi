import { StyleProp, ViewStyle, TextStyle } from "react-native";

export const mergeStyles = (
  baseStyle: StyleProp<ViewStyle | TextStyle>,
  overrideStyle: StyleProp<ViewStyle | TextStyle>
) => {
  return [
    baseStyle,
    Array.isArray(overrideStyle)
      ? Object.assign({}, ...overrideStyle)
      : overrideStyle,
  ];
};

export default mergeStyles;
