import { StyleSheet } from "react-native";
import { View } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";

const IconSizeContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <View
      style={[styles.iconWrapper, { width: RFValue(20), height: RFValue(20) }]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  iconWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
});
export default IconSizeContainer;
