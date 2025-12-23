import { Action, actionType } from "@/utils/permissions";

interface Links {
  self: Link;
  first: Link;
  last: Link;
}
interface SettingList {
  id: number;
  name: string;
  url: RelativePathString;
  subtitle?: string;
  icon: JSX.Element;
  actionIcon: "pen" | "arrow-right" | "";
  type?: "logout" | "api" | "can";
  apiUrl?: string;
  action?: Action;
  actionType?: actionType;
}
interface Link {
  href: string;
}
type IconProps = {
  width?: number;
  height?: number;
  size?: number;
  color?: string;
};
interface Meta {
  total_count: number;
  page_count: number;
  current_page: number;
  per_page: number;
}
interface appCommonValue {
  restaurant_id: string;
  other_page: string;
}
interface pageContent {
  title: string;
  content: string;
  sub_title: string;
}
type PrinterType = "EPSON" | "STAR" | "GOODCOM";

interface PrinterDevice {
  bdAddress?: string;
  deviceName?: string;
  deviceType?: PrinterType;
  interfaceType?: string;
  ipAddress?: string;
  macAddress?: string;
  target?: string;
}
type OrderStatus =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "In Prep"
  | "Ready"
  | "Served";
type chefStatus =
  | "Pending"
  | "Accepted"
  | "Prepared"
  | "Rejected"
  | "In Prep"
  | "Served";
interface SplitBillData {
  totalAmount: string;
  numberOfPeople: number;
  customAmounts: string[];
}

interface PaymentShare {
  personId: number;
  amount: number;
  isPaid: boolean;
}

interface BillSummaryData {
  totalAmount: number;
  splitAmount: number;
  remainingAmount: number;
}

type Employee = {
  id: number;
  first_name: string | null;
  last_name: string;
  email: string;
  mobile_number: string;
  employee_role: string;
  restaurant_ids: number[];
  status: 10 | 9;
  _links: any[];
};

type Department = {
  id: string;
  name: string;
};
type InventoryStatus =
  | "In Stock"
  | "Low Stock"
  | "Out of Stock"
  | "Received"
  | "Expired"
  | "Damaged"
  | "Reserved";

type InventoryItem = {
  id?: number;
  restaurant_id: number;
  title: string;
  description: string;
  quantity: string;
  unit: string;
  location: string;
  supplier: string;
  expiry_date: Date | string;
  status: InventoryStatus;
  created_at: string;
};
type InventoryItemForm = Omit<InventoryItem, "created_at" | "restaurant_id">;

interface Category {
  id: string;
  name: string;
}
interface employeeRole {
  id: string;
  name: string;
}
interface InventoryStatusType {
  id: string;
  name: string;
}
interface InventoryListResponse {
  items: InventoryItem[];
  _links: Links;
  _meta: Meta;
}
