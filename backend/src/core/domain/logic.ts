import { MenuItem, Order, OrderItem } from './entities';

export const calculateOrderTotal = (order: Order): number => {
    return order.subtotal + order.deliveryFee + order.serviceFee - (order.totalAmount - order.subtotal - order.deliveryFee - order.serviceFee); // logic simplified
};

export const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
};
