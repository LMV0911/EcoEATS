export type OrderStatus =
  | "created"
  | "pending_payment"
  | "paid"
  | "accepted"
  | "preparing"
  | "ready"
  | "picked_up"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface Address {
  id: string;
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  countryCode: string;
  latitude?: number;
  longitude?: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  isAvailable: boolean;
  stock: number;
  imageUrl?: string;
  calories?: number;
  restaurantId?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  itemNameSnapshot: string;
  unitPriceSnapshot: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  deliveryAddressId: string;
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  totalAmount: number;
  status: OrderStatus;
  placedAt: Date;
  serialNumber?: string;
  items?: OrderItem[];
  restaurantName?: string;
  customerName?: string;
  restaurantAddress?: string;
  deliveryAddress?: string;
  restaurantImageUrl?: string;
  restaurantLat?: number;
  restaurantLng?: number;
  deliveryLat?: number;
  deliveryLng?: number;
  // Compatibility
  totalPrice?: number;
  createdAt?: Date;
  clientId?: string;
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: "customer" | "courier" | "restaurant_admin" | "staff" | "admin";
  isActive: boolean;
  courierLevel?: "standard" | "expert";
}

export interface Restaurant {
  id: string;
  userId: string;
  name: string;
  description?: string;
  cuisineType?: string;
  status: string;
  imageUrl?: string;
  rating?: number;
  preparationTimeAvgMin?: number;
  address?: Address;
  addressString?: string;
  ownerEmail?: string;
}

export interface Customer {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  defaultAddressId?: string;
}

export interface Courier {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  status: "offline" | "available" | "busy" | "suspended";
  level: "standard" | "expert"; // Added for business rule: "Livreur Expert"
  rating?: number;
}
export interface Review {
  id: string;
  orderId: string;
  restaurantId: string;
  rating: number;
  comment?: string;
  createdAt?: Date;
  email?: string; // Jointure avec users
}
