import { IRepository } from '../ports';
import { Result, ok, fail } from '../../domain/result';
import { Order, OrderItem } from '../../domain/entities';

export interface PlaceOrderItem {
    dishId: string | number;
    dishName: string;
    priceAtOrder: number;
    quantity: number;
}

export interface PlaceOrderRequest {
    clientId: string;
    restaurantId: string;
    items: PlaceOrderItem[];
    totalPrice: number;
}

export class PlaceOrderUseCase {
    private readonly DEFAULT_DELIVERY_FEE = 2.50;
    private readonly DEFAULT_ADDRESS_ID = "1";

    constructor(private readonly repository: IRepository) {}

    async execute(request: PlaceOrderRequest): Promise<Result<Order, string>> {
        const { clientId, restaurantId, items, totalPrice } = request;

        if (!items || items.length === 0) {
            return fail('Order must contain at least one item');
        }

        for (const item of items) {
            const dish = await this.repository.getDishById(item.dishId.toString());
            if (!dish || dish.stock <= 0) return fail(`Plat "${item.dishName}" indisponible`);
            dish.stock -= item.quantity;
            await this.repository.saveDish(dish);
        }

        const restaurant = await this.repository.getRestaurantById(restaurantId.toString());
        const customer = await this.repository.getUserById(clientId.toString());
        const distance = 3.2; 
        const deliveryFee = 2.5 + (distance * 0.5);
        const orderId = Math.floor(Math.random() * 1e6).toString();
        const order: Order = {
            id: orderId,
            customerId: clientId.toString(),
            customerName: customer?.email.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ') || 'Client EcoEATS',
            restaurantId: restaurantId.toString(),
            restaurantName: restaurant?.name || 'Restaurant EcoEATS',
            restaurantAddress: restaurant?.addressString || 'Adresse Restaurant',
            deliveryAddress: 'Adresse Client Demo',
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
        return ok(order);
    }
}
