import { Links, Meta } from "./common";

export interface OrderResponse {
  items: OrderItem[];
  _links: Links;
  _meta: Meta;
}

export interface OrderItem {
  status: string;
  payment_status: string;
  uuid: string;
  item_total: number;
  contact_number: string;
  address: string;
  order_date: string;
  expected_time: string;
  total: number;
  sub_total: number;
  shipping: string;
  additional_charge: number;
  shipping_charge: number;
  other: string;
  accept_reject_time: string;
  tax: number;
  tax_percentage: string;
  comments: string;
  payment_type: string;
  completion_time: string | null;
  for_now: string;
  distance: string;
  reject_reason_id: string | null;
  transaction_id: string | null;
  transaction_status: string | null;
  stripe_charge_id: string | null;
  stripe_capture_time: string | null;
  is_test: number;
  approx_delivery_pickup_time: string | null;
  is_review_email_sent: number;
  phone_code: string;
  is_notification_sent: number;
  refund_transaction_id: string | null;
  refund_amount: number | null;
  paytrail_type: number;
  timer: number;
  show_timer: boolean;
  currency_code: string;
  order_no: string;
  user_name: string;
  display_status: string;
  products: Product[];
  wrapper_text: string;
  show_accept_reject: boolean;
  restaurant_name: string;
  previous_order: string;
  call_customer: boolean;
  show_products: boolean;
}

export interface Product {
  price: number;
  quantity: number;
  created_at: string;
  name: string;
  sub_product_name: string;
  extraChoices: ExtraChoice[];
}

export interface ExtraChoice {
  name: string;
  extraChoiceItems: ExtraChoiceItem[];
}

export interface ExtraChoiceItem {
  price: string;
  name: string;
}
