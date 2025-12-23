import * as Device from "expo-device";
import { RFValue } from "react-native-responsive-fontsize";
import { vs } from "react-native-size-matters";

export const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
export const isTestMode = process.env.EXPO_PUBLIC_TEST_MODE === "1";
export const RAZORPAY_API_KEY = process.env.EXPO_RAZORPAY_API_Key_ID;
export const RAZORPAY_API_KEY_SECRET = process.env.EXPO_RAZORPAY_API_KEY_SECRET;
export const APP_NAME = "PizzaOvi";
export const KotIconSize = RFValue(14);
export const SettingIconSize = RFValue(16);
export const OrderIconSize = RFValue(16);

export const isTablet = Device.deviceType === Device.DeviceType.TABLET;
export const TabIconSize: number = isTablet ? RFValue(18) : RFValue(15);
export const tabBarHeight = isTablet ? vs(58) : vs(50);
