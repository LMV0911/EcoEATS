import { Router } from 'express';
import { IRepository } from '../../core/application/ports';
import { authenticate, authorize } from '../security';

export const createAdminRouter = (repo: IRepository) => {
    const router = Router();

    router.get('/stats', authenticate(repo), authorize(['admin']), async (req, res) => {
        const users = await repo.getUsers();
        const restaurants = await repo.getRestaurants();
        const orders = await repo.getOrders();
        
        res.json({
            usersCount: users.length,
            restaurantsCount: restaurants.length,
            couriersCount: users.filter(u => u.role === 'courier').length,
            ordersCount: orders.length
        });
    });

    router.get('/couriers/:userId/earnings', authenticate(repo), authorize(['admin', 'courier']), async (req, res) => {
        const earnings = await repo.getCourierEarnings(req.params.userId as string);
        res.json({ earnings });
    });

    return router;
};
