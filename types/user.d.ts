export interface User {
  email?: string;
  status?: number;
  first_name?: string;
  mobile_number?: string;
  is_newsletter?: boolean | null;
  created_at?: number;
  updated_at?: number;
  last_name?: string | null;
  language_id?: string;
  default_address?: number;
  stripe_customer_id?: string | null;
  phone_code?: string | null;
  last_login_time?: string;
  userAccess?: UserAccess;
  role?: Role;
  _links?: UserLinks;
}

export type Role = "Admin" | "Manager" | "user";

export interface UserAccess {
  access_token: string;
  device_token: string;
  device_type: number;
  login_type: number;
  user_id: number;
  login_time: string;
  status: number;
}

export interface UserLinks {
  edit: Link;
  restaurants: Link;
  create_restaurant: Link;
  login_url: Link;
}

export interface Link {
  href: string;
}
