"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatPrice = exports.calculateOrderTotal = void 0;
const calculateOrderTotal = (order) => {
    return order.subtotal + order.deliveryFee + order.serviceFee - (order.totalAmount - order.subtotal - order.deliveryFee - order.serviceFee); // logic simplified
};
exports.calculateOrderTotal = calculateOrderTotal;
const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
};
exports.formatPrice = formatPrice;
