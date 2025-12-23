import ThemedText from "@/components/ThemedText";
import { translation } from "@/types/appSetting";
import { formatMinutes } from "@/utils";
import React, { memo } from "react";
import { Pressable, View } from "react-native";
import { s } from "react-native-size-matters";

interface CustomerInfoProps {
  userName: string;
  contactNumber: string;
  address?: string;
  distance?: string;
  onPressPhone: () => void;
  translation: translation;
  styles: any;
  approxdeliverypickupTime?: string | null;
}

const CustomerInfo = memo<CustomerInfoProps>(
  ({
    userName,
    contactNumber,
    address,
    distance,
    onPressPhone,
    translation,
    approxdeliverypickupTime,
    styles,
  }) => {
    return (
      <View style={styles.section}>
        <ThemedText style={[styles.text, styles.bold]}>{userName}</ThemedText>
        <View style={styles.infoRow}>
          <ThemedText style={styles.text}>
            {translation?.phone_print}
          </ThemedText>
          <Pressable onPress={onPressPhone}>
            <ThemedText style={[styles.text, { marginLeft: 4 }]}>
              {contactNumber}
            </ThemedText>
          </Pressable>
        </View>
        {!!address && (
          <View style={[styles.infoRow, { paddingRight: s(12) }]}>
            <ThemedText style={styles.text}>{translation?.address}</ThemedText>
            <ThemedText style={[styles.text, { marginLeft: 4, width: "85%" }]}>
              {address}
            </ThemedText>
          </View>
        )}
        {!!distance && (
          <View style={[styles.infoRow, { alignItems: "center" }]}>
            <ThemedText style={styles.text}>
              {translation?.distance_to_customer}
            </ThemedText>
            <ThemedText style={[styles.text, { marginLeft: 4 }]}>
              {distance}
            </ThemedText>
          </View>
        )}
        {!!approxdeliverypickupTime && (
          <View style={[styles.infoRow, { alignItems: "center" }]}>
            <ThemedText style={styles.text}>
              {translation?.accepted_time ?? "Accepted Time"}
            </ThemedText>
            <ThemedText style={[styles.text, { marginLeft: 4 }]}>
              {formatMinutes(Number(approxdeliverypickupTime ?? 0))}
            </ThemedText>
          </View>
        )}
      </View>
    );
  }
);

export default CustomerInfo;

CustomerInfo.displayName = "CustomerInfo";
