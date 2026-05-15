import { Router } from 'express';
import { IRepository } from '../../core/application/ports';

export const createDishRouter = (repo: IRepository) => {
    const router = Router();

    router.get('/', async (req, res) => {
        const dishes = await repo.getDishes();
        res.json(dishes);
    });

    router.post('/', async (req, res) => {
        const dish = req.body;
        if (!dish.id) dish.id = Math.floor(Math.random() * 1000000).toString();
        await repo.saveDish(dish);
        res.status(201).json(dish);
    });

    router.put('/:id', async (req, res) => {
        const dish = req.body;
        dish.id = req.params.id;
        await repo.saveDish(dish);
        res.json(dish);
    });

    router.delete('/:id', async (req, res) => {
        await repo.deleteDish(req.params.id);
        res.status(204).send();
    });

    return router;
};
