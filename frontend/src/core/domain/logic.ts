import { Cart, Dish } from './entities';



export const calculateCartTotal = (items: { dish: Dish; quantity: number }[]): number => {
    return items.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
};

export const calculateDeliveryFee = (distanceKm: number): number => {
    const BASE_FEE = 2.5;
    const PRICE_PER_KM = 0.5;
    return BASE_FEE + (distanceKm * PRICE_PER_KM);
};

export const calculateServiceFee = (total: number): number => {
    return total * 0.05; // 5% service fee
};

export const canAddtoCart = (cart: Cart, dish: Dish): boolean => {
    if (!cart.restaurantId) return true;
    return !dish.restaurantId || cart.restaurantId === dish.restaurantId;
};

export const isOutOfStock = (dish: Dish): boolean => {
    return !dish.isAvailable;
};

export const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
};

export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return Math.round(d * 10) / 10;
};

export const calculateEstimatedTime = (distanceKm: number, vehicle: 'bike' | 'car'): number => {
    const avgSpeed = vehicle === 'bike' ? 15 : 30; // km/h
    const timeHours = distanceKm / avgSpeed;
    const timeMinutes = Math.round(timeHours * 60) + 5; // Add 5 mins buffer
    return timeMinutes;
};
