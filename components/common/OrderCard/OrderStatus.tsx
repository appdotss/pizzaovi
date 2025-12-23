import ThemedText from "@/components/ThemedText";
import React, { memo } from "react";
import { View } from "react-native";

interface OrderStatusProps {
  shipping: string;
  paymentStatus: string;
  expectedTime: string;
  forNow: string;
  translation: any;
  styles: any;
}

const OrderStatus = memo<OrderStatusProps>(
  ({ shipping, paymentStatus, expectedTime, forNow, translation, styles }) => (
    <View style={styles.section}>
      <View style={styles.between}>
        <ThemedText style={[styles.text, styles.bold]}>{shipping}</ThemedText>
        <ThemedText style={[styles.text, styles.bold]}>
          {paymentStatus}
        </ThemedText>
      </View>
      <View style={[styles.infoRow, { justifyContent: "space-between" }]}>
        <View style={{ flexDirection: "row" }}>
          <ThemedText style={[styles.text]}>
            {translation?.expected_time}
          </ThemedText>
          <ThemedText style={styles.text}>{expectedTime}</ThemedText>
        </View>
      </View>
      <View>
        <ThemedText style={[styles.text, styles.bold]}>{forNow}</ThemedText>
      </View>
    </View>
  )
);

export default OrderStatus;

OrderStatus.displayName = "OrderStatus";
