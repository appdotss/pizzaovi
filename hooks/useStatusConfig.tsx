import { useColorScheme } from "react-native";
export type OrderStatus =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "In Prep"
  | "Ready"
  | "active"
  | "inactive"
  | "total"
  | "Served"
  | "In Stock"
  | "Low Stock"
  | "Out of Stock"
  | "Soup"
  | "Main Course"
  | "Side Dish"
  | "Dessert"
  | "Appetizer"
  | "Expired"
  | "Prepared"
  | "Beverage"
  | "Received"
  | "Damaged"
  | "Available"
  | "Occupied"
  | "Reserved";

export const orderStatusLabels: Record<OrderStatus, string> = {
  Pending: "Pending",
  Accepted: "Accepted",
  Rejected: "Rejected",
  "In Prep": "In Prep",
  Prepared: "Ready",
  Served: "Served",
  active: "Active",
  inactive: "Inactive",
  total: "Total",
  "In Stock": "In Stock",
  "Low Stock": "Low Stock",
  "Out of Stock": "Out of Stock",
  Soup: "Soup",
  "Main Course": "Main Course",
  "Side Dish": "Side Dish",
  Dessert: "Dessert",
  Appetizer: "Appetizer",
  Beverage: "Beverage",
  Available: "Available",
  Occupied: "Occupied",
  Reserved: "Reserved",
  Ready: "Ready",
  Received: "Received",
  Expired: "Expired",
  Damaged: "Damaged",
};

export default function useStatusConfig() {
  const colorScheme = useColorScheme();
  const lightColors = {
    warning: {
      main: "#FFA000",
      bg: "#FFC885",
      border: "rgba(255, 200, 133, 1)",
    },
    success: {
      main: "#4CAF50",
      bg: "#B1FEBD",
      border: "rgba(177, 254, 189, 1)",
    },
    danger: {
      main: "#F44336",
      bg: "#FFACAC",
      border: "rgba(255, 172, 172, 1)",
    },
    info: {
      main: "rgba(106, 90, 205, 1)",
      bg: "#D5CEFF",
      border: "rgba(213, 206, 255, 1)",
    },
    purple: {
      main: "rgba(151, 44, 170, 1)",
      bg: "#F8D3FF",
      border: "rgba(248, 211, 255, 1)",
    },
    blue: {
      main: "rgba(24, 114, 216, 1)",
      bg: "#AFD4FF",
      border: "rgba(175, 212, 255, 1)",
    },
  };
  const darkColors = {
    warning: {
      main: "#FFA000",
      bg: "rgba(255, 182, 92, 1)",
      border: "rgba(255, 182, 92, 1)",
    },
    success: {
      main: "#4CAF50",
      bg: "rgba(137, 255, 196, 1)",
      border: "rgba(137, 255, 196, 1)",
    },
    danger: {
      main: "#F44336",
      bg: "rgba(255, 139, 139, 1)",
      border: "rgba(255, 139, 139, 1)",
    },
    info: {
      main: "rgba(106, 90, 205, 1)",
      bg: "rgba(193, 183, 255, 1)",
      border: "rgba(193, 183, 255, 1)",
    },
    purple: {
      main: "rgba(151, 44, 170, 1)",
      bg: "rgba(245, 187, 255, 1)",
      border: "rgba(245, 187, 255, 1)",
    },
    blue: {
      main: "rgba(24, 114, 216, 1)",
      bg: "rgba(141, 194, 255, 1)",
      border: "rgba(141, 194, 255, 1)",
    },
  };
  const statusColorMap = colorScheme === "dark" ? darkColors : lightColors;
  const statusToColorCategory: Record<
    OrderStatus,
    keyof typeof statusColorMap
  > = {
    Pending: "warning",
    Accepted: "success",
    Rejected: "danger",
    "In Prep": "info",
    Prepared: "purple",
    Ready: "purple",
    Served: "blue",
    active: "success",
    inactive: "danger",
    total: "info",
    "In Stock": "success",
    "Low Stock": "warning",
    "Out of Stock": "danger",
    Soup: "warning",
    "Main Course": "success",
    "Side Dish": "info",
    Dessert: "purple",
    Appetizer: "blue",
    Beverage: "warning",
    Available: "success",
    Occupied: "danger",
    Reserved: "warning",
    Received: "success",
    Expired: "warning",
    Damaged: "danger",
  };

  const getStatusColor = (status: OrderStatus) =>
    statusColorMap[statusToColorCategory[status]] || "";
  return { getStatusColor };
}
