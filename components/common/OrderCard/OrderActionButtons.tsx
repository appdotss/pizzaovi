import React, { memo } from "react";
import { View, TouchableOpacity } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { Theme } from "@/theme/ThemeProvider";
import ThemedText from "@/components/ThemedText";

interface ActionButtonsProps {
  onPressReject: () => void;
  onPressAccept: () => void;
  translation: any;
  styles: any;
  themeStyles: Theme;
}

const OrderActionButtons = memo<ActionButtonsProps>(
  ({ onPressReject, onPressAccept, translation, styles, themeStyles }) => (
    <View style={{ flexDirection: "row" }}>
      <TouchableOpacity
        onPress={onPressReject}
        activeOpacity={0.9}
        style={[
          styles.btn,
          {
            backgroundColor: themeStyles.colors.error,
            borderBottomStartRadius: 8,
          },
        ]}
      >
        <ThemedText
          style={{
            color: themeStyles.colors.cardWhite,
            fontSize: RFValue(14),
          }}
        >
          {translation.reject}
        </ThemedText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onPressAccept}
        activeOpacity={0.7}
        style={[
          styles.btn,
          {
            backgroundColor: themeStyles.colors.success,
            borderBottomEndRadius: 8,
          },
        ]}
      >
        <ThemedText
          style={[{ color: themeStyles.colors.black, fontSize: RFValue(14) }]}
        >
          {translation.accept}
        </ThemedText>
      </TouchableOpacity>
    </View>
  )
);

export default OrderActionButtons;

OrderActionButtons.displayName = "OrderActionButtons";
