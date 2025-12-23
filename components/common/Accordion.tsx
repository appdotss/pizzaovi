import React, { useState } from "react";
import {
  LayoutAnimation,
  Platform,
  StyleSheet,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { IconButton, MD3Colors, useTheme } from "react-native-paper";
import ThemedText from "../ThemedText";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
interface CustomAccordionProps {
  title: string;
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  children: React.ReactNode;
}

const CustomAccordion: React.FC<CustomAccordionProps> = ({
  title,
  leftComponent,
  rightComponent,
  children,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const theme = useTheme();

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <TouchableOpacity
        style={styles.header}
        onPress={toggleExpand}
        activeOpacity={0.7}
      >
        {leftComponent ? (
          <View style={styles.sideComponent}>{leftComponent}</View>
        ) : (
          <View style={styles.spacer} />
        )}
        <ThemedText
          style={[styles.title, { color: theme.colors.onBackground }]}
          numberOfLines={1}
        >
          {title}
        </ThemedText>

        {rightComponent ? (
          <View style={styles.sideComponent}>{rightComponent}</View>
        ) : (
          <View style={styles.spacer} />
        )}

        <IconButton
          icon={
            expanded
              ? "chevron-up-circle-outline"
              : "chevron-down-circle-outline"
          }
          iconColor={expanded ? MD3Colors.primary60 : MD3Colors.primary40}
          size={26}
          onPress={toggleExpand}
        />
      </TouchableOpacity>
      {expanded && <View style={styles.content}>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    marginHorizontal: 10,
  },
  sideComponent: {
    width: 40,
    alignItems: "center",
  },
  spacer: {
    width: 40,
  },
  content: {
    padding: 14,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
});

export default CustomAccordion;
