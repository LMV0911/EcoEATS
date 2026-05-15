import { Order, User } from "../../domain/entities";

export interface DbRow {
  id: string | number;
  [key: string]: unknown;
}

export interface MenuItemRow extends DbRow {
  category_id: string | number;
  name: string;
  description: string;
  price: string | number;
  is_available: boolean;
  stock: number;
  image_url?: string;
  calories?: number;
}

export interface UserRow extends DbRow {
  email: string;
  phone?: string;
  role: User["role"];
  is_active: boolean;
  password_hash?: string;
}

export interface RestaurantRow extends DbRow {
  user_id: string | number;
  name: string;
  cuisine_type?: string;
  status: string;
  image_url?: string;
  rating?: string | number;
  preparation_time_avg_min?: number;
}

export interface OrderRow extends DbRow {
  customer_id: string | number;
  restaurant_id: string | number;
  delivery_address_id: string | number;
  subtotal: string | number;
  delivery_fee: string | number;
  service_fee: string | number;
  total_amount: string | number;
  status: Order["status"];
  placed_at: Date;
  serial_number?: string;
  restaurant_name?: string;
  restaurant_address?: string;
  restaurant_image_url?: string;
  restaurant_lat?: string | number;
  restaurant_lng?: string | number;
  delivery_lat?: string | number;
  delivery_lng?: string | number;
}
