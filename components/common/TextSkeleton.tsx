import React from "react";
import { View, StyleSheet } from "react-native";

const TextSkeleton = ({ width = 100, height = 16 }) => {
  return <View style={[styles.skeleton, { width, height }]} />;
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginVertical: 4,
  },
});

export default TextSkeleton;
