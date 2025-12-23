import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextStyle, View, ViewStyle } from "react-native";
import { useTheme } from "react-native-paper";
import ThemedText from "../ThemedText";

interface EmptyListProps {
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  iconSize?: number;
  iconColor?: string;
  text?: string;
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

const EmptyList: React.FC<EmptyListProps> = ({
  icon = "information-outline",
  iconSize = 64,
  text = "No items found",
  textStyle = {},
  containerStyle = {},
}) => {
  const theme = useTheme();
  return (
    <View style={[styles.container, containerStyle]}>
      <MaterialCommunityIcons
        name={icon}
        size={iconSize}
        color={theme.colors.secondary}
      />
      <ThemedText style={[styles.text, textStyle]}>{text}</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  text: {
    marginTop: 10,
    textAlign: "center",
  },
});

export default EmptyList;
