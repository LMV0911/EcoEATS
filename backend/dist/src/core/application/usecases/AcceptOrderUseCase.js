"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcceptOrderUseCase = void 0;
const result_1 = require("../../domain/result");
class AcceptOrderUseCase {
    constructor(repository) {
        this.repository = repository;
    }
    async execute(orderId, courierUserId) {
        const order = await this.repository.getOrderById(orderId);
        if (!order)
            return (0, result_1.fail)('Commande introuvable.');
        const user = await this.repository.getUserById(courierUserId);
        if (!user || user.role !== 'courier')
            return (0, result_1.fail)('Utilisateur non autorisé.');
        const allOrders = await this.repository.getOrders();
        const activeDeliveries = allOrders.filter(o => (o.status === 'picked_up' || o.status === 'accepted') &&
            o.customerId === courierUserId);
        const isExpert = user.email.includes('expert') || user.email === 'luc.martin@livreur.ecoeats.fr';
        if (activeDeliveries.length >= 1 && !isExpert) {
            return (0, result_1.fail)('Un livreur standard ne peut accepter qu’une seule livraison à la fois.');
        }
        if (activeDeliveries.length >= 2) {
            return (0, result_1.fail)('Limite maximale de livraisons atteinte.');
        }
        if (activeDeliveries.length === 1 && isExpert) {
            const currentOrder = activeDeliveries[0];
            if (currentOrder.restaurantId !== order.restaurantId) {
                return (0, result_1.fail)('En tant qu’Expert, vous ne pouvez cumuler deux livraisons que si elles proviennent du même restaurant.');
            }
        }
        order.status = 'picked_up';
        await this.repository.saveOrder(order);
        return (0, result_1.ok)(order);
    }
}
exports.AcceptOrderUseCase = AcceptOrderUseCase;
