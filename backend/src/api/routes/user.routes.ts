import { Router } from 'express';
import { IRepository } from '../../core/application/ports';

export const createUserRouter = (repo: IRepository) => {
    const router = Router();

    router.get('/', async (req, res) => {
        const users = await repo.getUsers();
        res.json(users);
    });

    router.get('/:id', async (req, res) => {
        const user = await repo.getUserById(req.params.id);
        res.json(user);
    });

    router.patch('/:id/status', async (req, res) => {
        const { id } = req.params;
        const { isActive } = req.body;
        const user = await repo.getUserById(id);
        if (!user) return res.status(404).send('User not found');
        user.isActive = isActive;
        await repo.saveUser(user);
        res.json(user);
    });

    router.put('/:id', async (req, res) => {
        const { id } = req.params;
        const userData = req.body;
        userData.id = id;
        await repo.saveUser(userData);
        res.json(userData);
    });

    router.delete('/:id', async (req, res) => {
        await repo.deleteUser(req.params.id);
        res.status(204).send();
    });

    router.get('/:userId/restaurants', async (req, res) => {
        const restaurants = await repo.getRestaurantsByUserId(req.params.userId);
        res.json(restaurants);
    });

    router.get('/:userId/orders', async (req, res) => {
        const orders = await repo.getOrders();
        const userOrders = orders.filter(o => o.customerId === req.params.userId || o.clientId === req.params.userId);
        res.json(userOrders);
    });

    return router;
};
