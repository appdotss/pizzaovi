import { restaurantAtom } from "@/atoms/restaurantAtom";
import { ADMIN_PATH, PUBLIC_ROUTES } from "@/constants/navigation";
import { Theme } from "@/theme/ThemeProvider";
import { Restaurant } from "@/types/restaurant";
import { getUser } from "@/utils";
import { storage } from "@/utils/mmkv";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import { useSetAtom } from "jotai";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { useTheme } from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import ThemedText from "../ThemedText";
import SectionCardWrapper from "./SectionCardWrapper";
interface Props extends Restaurant {
  index: number;
}
export default function RestaurantCard(props: Props) {
  const { name, address, uuid = "", index } = props;
  const { colors } = useTheme() as Theme;
  const router = useRouter();
  const setSelectedRestaurant = useSetAtom(restaurantAtom);
  const user = getUser();
  const RoleNavigation = {
    Manager: ADMIN_PATH.RESTAURANT_ORDERS(uuid),
    Admin: ADMIN_PATH.RESTAURANT_ORDERS(uuid),
    user: PUBLIC_ROUTES.LOGIN,
  };
  const handlePressRestaurant = () => {
    setSelectedRestaurant(props);
    storage.set("restaurant_id", uuid);
    if (!user?.role) return;
    router.push(RoleNavigation[user.role]);
  };
  return (
    <SectionCardWrapper testID={`restaurant-card-${index}`}>
      <TouchableOpacity
        style={{
          flexDirection: "row",
        }}
        activeOpacity={0.7}
        onPress={handlePressRestaurant}
      >
        <View style={{ flex: 1 }}>
          <ThemedText
            variant="headingThin"
            style={{
              color: colors.text,
              fontSize: RFValue(14),
            }}
          >
            {name}
          </ThemedText>
          <ThemedText
            style={{
              color: colors.gray,
              fontSize: RFValue(11),
              lineHeight: RFValue(14),
              marginTop: 4,
            }}
          >
            {address}
          </ThemedText>
        </View>

        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 50,
              padding: 3,
              shadowColor: colors.text,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 5,
              elevation: 3,
            }}
          >
            <Entypo name="chevron-small-right" size={24} color={colors.gray} />
          </View>
        </View>
      </TouchableOpacity>
    </SectionCardWrapper>
  );
}
