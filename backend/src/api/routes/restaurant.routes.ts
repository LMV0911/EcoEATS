import { Router } from 'express';
import { IRepository } from '../../core/application/ports';
import { GetRestaurantDetailsUseCase } from '../../core/application/usecases/GetRestaurantDetailsUseCase';

export const createRestaurantRouter = (repo: IRepository) => {
    const router = Router();
    const getRestaurantDetailsUseCase = new GetRestaurantDetailsUseCase(repo);

    router.get('/', async (req, res) => {
        const restaurants = await repo.getRestaurants();
        res.json(restaurants);
    });

    router.get('/:idOrSlug', async (req, res) => {
        const result = await getRestaurantDetailsUseCase.execute(req.params.idOrSlug);
        if (result.isFailure) return res.status(404).json({ error: result.error });
        res.json(result.value);
    });

    router.get('/:id/dishes', async (req, res) => {
        const dishes = await repo.getDishes();
        const restaurantDishes = dishes.filter(d => d.restaurantId === req.params.id);
        res.json(restaurantDishes);
    });

    router.post('/', async (req, res) => {
        const restaurant = req.body;
        if (restaurant.ownerEmail) {
            const user = await repo.getUserByEmail(restaurant.ownerEmail);
            if (user) restaurant.userId = user.id;
        }
        if (!restaurant.id) restaurant.id = Math.floor(Math.random() * 1000000).toString();
        await repo.saveRestaurant(restaurant);
        res.status(201).json(restaurant);
    });

    router.put('/:id', async (req, res) => {
        const restaurant = req.body;
        restaurant.id = req.params.id;
        if (restaurant.ownerEmail) {
            const user = await repo.getUserByEmail(restaurant.ownerEmail);
            if (user) restaurant.userId = user.id;
        }
        await repo.saveRestaurant(restaurant);
        res.json(restaurant);
    });

    router.delete('/:id', async (req, res) => {
        await repo.deleteRestaurant(req.params.id);
        res.status(204).send();
    });

    router.get('/:id/reviews', async (req, res) => {
        try {
            const reviews = await repo.getReviewsByRestaurantId(req.params.id);
            res.json(reviews);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch reviews' });
        }
    });

    router.get('/:restaurantId/orders', async (req, res) => {
        const orders = await repo.getOrders();
        const filteredOrders = orders.filter(o => o.restaurantId === req.params.restaurantId);
        res.json(filteredOrders);
    });

    router.patch('/:id/status', async (req, res) => {
        const { status } = req.body;
        const restaurant = await repo.getRestaurantById(req.params.id);
        if (!restaurant) return res.status(404).json({ error: 'Restaurant introuvable' });
        
        restaurant.status = status;
        await repo.saveRestaurant(restaurant);
        res.json(restaurant);
    });

    return router;
};
