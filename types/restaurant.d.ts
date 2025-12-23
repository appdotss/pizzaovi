import { Links, Meta } from "./common";

export interface RestaurantResponse {
  items: Restaurant[];
  _links: Links;
  _meta: Meta;
}

export interface Restaurant {
  country_id: number;
  name: string;
  registration_no: string;
  street_number: string;
  postal_code: string;
  city: string;
  user_id: number;
  is_pickup: number;
  is_delivery: number;
  accept_cash_pay: boolean;
  accept_online_pay: boolean;
  is_operating_hours_different: boolean;
  is_pickup_time_same_all_days: boolean;
  is_delivery_time_same_all_days: boolean | null;
  uuid: string;
  latitude: string;
  longitude: string;
  status: number;
  slug_name: string;
  slug_uuid: string | null;
  cover_image: string;
  address: string;
  contact_number: string;
  avg_rating: number | null;
  avg_time: string;
  rating_count: number;
  timezone_id: number;
  pin: number;
  is_restaurant_closed: boolean | null;
  is_pickup_closed: number;
  is_delivery_closed: number;
  approved_at: string;
  stripe_account_id: string | null;
  is_stripe_setup: number;
  avg_pickup_time: string;
  is_restaurant_sent: boolean;
  created_at: string | null;
  is_configured: boolean;
  email?: string;
}
