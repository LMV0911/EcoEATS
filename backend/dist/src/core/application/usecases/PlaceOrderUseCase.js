"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceOrderUseCase = void 0;
const result_1 = require("../../domain/result");
class PlaceOrderUseCase {
    constructor(repository) {
        this.repository = repository;
        this.DEFAULT_DELIVERY_FEE = 2.50;
        this.DEFAULT_ADDRESS_ID = "1";
    }
    async execute(request) {
        const { clientId, restaurantId, items, totalPrice } = request;
        if (!items || items.length === 0) {
            return (0, result_1.fail)('Order must contain at least one item');
        }
        for (const item of items) {
            const dish = await this.repository.getDishById(item.dishId.toString());
            if (!dish || dish.stock <= 0)
                return (0, result_1.fail)(`Plat "${item.dishName}" indisponible`);
            dish.stock -= item.quantity;
            await this.repository.saveDish(dish);
        }
        const distance = 3.2;
        const deliveryFee = 2.5 + (distance * 0.5);
        const orderId = Math.floor(Math.random() * 1e6).toString();
        const order = {
            id: orderId,
            customerId: clientId.toString(),
            restaurantId: restaurantId.toString(),
            deliveryAddressId: "1",
            subtotal: totalPrice - deliveryFee - (totalPrice * 0.05),
            deliveryFee,
            serviceFee: totalPrice * 0.05,
            totalAmount: totalPrice,
            status: 'paid',
            placedAt: new Date(),
            serialNumber: `ORD-${Date.now()}`,
            items: items.map(i => ({
                id: Math.random().toString(),
                orderId: orderId,
                menuItemId: i.dishId.toString(),
                itemNameSnapshot: i.dishName,
                unitPriceSnapshot: i.priceAtOrder,
                quantity: i.quantity,
                lineTotal: i.priceAtOrder * i.quantity
            }))
        };
        await this.repository.saveOrder(order);
        return (0, result_1.ok)(order);
    }
}
exports.PlaceOrderUseCase = PlaceOrderUseCase;
