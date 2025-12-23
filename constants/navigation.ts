import { RelativePathString } from "expo-router";

export const adminPrefix = "/(auth)/(admin)";
export const waiterPrefix = "/(auth)/(waiter)";
export const kotPrefix = "/(auth)/(kot)";
export const PUBLIC_ROUTES = {
  LOGIN: "/login" as RelativePathString,
};
export const COMMON_ROUTES = {
  PROFILE: `${adminPrefix}/profile` as RelativePathString,
  LANGUAGE: `${adminPrefix}/language` as RelativePathString,
  PRINTER: `${adminPrefix}/printer` as RelativePathString,
  UNAUTHORIZE: `/unauthorize` as RelativePathString,
};
export const ADMIN_PATH = {
  LOGIN_SUCCESS_ADMIN: `${adminPrefix}/(tabs)` as RelativePathString,
  APP_SETTINGS: `${adminPrefix}/app-setting` as RelativePathString,
  RESTAURANT_SETTING: `${adminPrefix}/restaurant-setting` as RelativePathString,
  RESTAURANT: "/restaurant" as RelativePathString,
  OTHER_PAGES: (url: string) => `/other-pages/${url}` as RelativePathString,
  RESTAURANT_CONFIGURATION:
    `${adminPrefix}/restaurant-configuration` as RelativePathString,
  RESTAURANT_ORDERS: (id: string) =>
    `${adminPrefix}/(tabs)/${id}` as RelativePathString,
  EMPLOYEE_MANAGEMENT:
    `${adminPrefix}/employee-management` as RelativePathString,
  INVENTORY_MANAGEMENT:
    `${adminPrefix}/inventory-management` as RelativePathString,
  RECIPE_MANAGEMENT: `${adminPrefix}/recipe-management` as RelativePathString,
  ORDER_DETAILS: `${adminPrefix}/order-details` as RelativePathString,
  SETTINGS: `${adminPrefix}/(tabs)/settings` as RelativePathString,
  PRINTER_STAR: `${adminPrefix}/printer-star` as RelativePathString,
  PRINTER_ESPN: `${adminPrefix}/printer-epson` as RelativePathString,
  PRINTER_GOODCOM: `${adminPrefix}/printer-goodcom` as RelativePathString,
};
