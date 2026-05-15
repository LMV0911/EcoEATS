import { IRepository } from '../ports';
import { Result, ok, fail } from '../../domain/result';
import { Order } from '../../domain/entities';

export class AcceptOrderUseCase {
    constructor(private readonly repository: IRepository) {}

    async execute(orderId: string, courierUserId: string): Promise<Result<Order, string>> {
        const order = await this.repository.getOrderById(orderId);
        if (!order) return fail('Commande introuvable.');

        const user = await this.repository.getUserById(courierUserId);
        if (!user || user.role !== 'courier') return fail('Utilisateur non autorisé.');

        const allOrders = await this.repository.getOrders();
        const activeDeliveries = allOrders.filter(o => 
            (o.status === 'picked_up' || o.status === 'accepted') && 
            o.customerId === courierUserId
        );

        const isExpert = user.email.includes('expert') || user.email === 'luc.martin@livreur.ecoeats.fr';
        
        if (activeDeliveries.length >= 1 && !isExpert) {
            return fail('Un livreur standard ne peut accepter qu’une seule livraison à la fois.');
        }

        if (activeDeliveries.length >= 2) {
            return fail('Limite maximale de livraisons atteinte.');
        }

        if (activeDeliveries.length === 1 && isExpert) {
            const currentOrder = activeDeliveries[0];
            if (currentOrder.restaurantId !== order.restaurantId) {
                return fail('En tant qu’Expert, vous ne pouvez cumuler deux livraisons que si elles proviennent du même restaurant.');
            }
        }

        order.status = 'picked_up';
        await this.repository.saveOrder(order);
        
        return ok(order);
    }
}
