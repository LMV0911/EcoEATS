export type OrderStatus = 'created' | 'pending_payment' | 'paid' | 'accepted' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled' | 'refunded';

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

export interface Dish {
    id: string;
    categoryId: string;
    name: string;
    description: string;
    price: number;
    isAvailable: boolean;
    imageUrl?: string;
    calories?: number;
    // Compatibility with old code
    restaurantId?: string; 
    stock?: number;
    allergens?: string[];
}

export interface OrderItem {
    id: string;
    orderId: string;
    menuItemId: string;
    itemNameSnapshot: string;
    unitPriceSnapshot: number;
    quantity: number;
    lineTotal: number;
    // Compatibility with old code
    dish?: Dish;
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
    clientId?: string;
    totalPrice?: number;
    createdAt?: Date;
}

export interface Cart {
    restaurantId: string | null;
    items: { dish: Dish; quantity: number }[];
}

export interface User {
    id: string;
    email: string;
    phone?: string;
    role: 'customer' | 'courier' | 'restaurant_admin' | 'staff' | 'admin';
    isActive: boolean;
    // Compatibility
    name?: string;
    wallet?: number;
}

export interface Restaurant {
    id: string;
    userId: string;
    name: string;
    ownerEmail?: string;
    cuisineType?: string;
    status: string;
    imageUrl?: string;
    rating?: number;
    preparationTimeAvgMin?: number;
    address?: Address;
    addressString?: string;
}
