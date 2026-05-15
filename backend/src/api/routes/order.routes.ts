import { Router } from 'express';
import { IRepository } from '../../core/application/ports';
import { PlaceOrderUseCase } from '../../core/application/usecases/PlaceOrderUseCase';
import { AcceptOrderUseCase } from '../../core/application/usecases/AcceptOrderUseCase';
import { OrderStatus } from '../../core/domain/entities';

export const createOrderRouter = (repo: IRepository) => {
    const router = Router();
    const placeOrderUseCase = new PlaceOrderUseCase(repo);
    const acceptOrderUseCase = new AcceptOrderUseCase(repo);

    router.get('/', async (req, res) => res.json(await repo.getOrders()));

    router.get('/:id', async (req, res) => {
        const order = await repo.getOrderById(req.params.id);
        if (!order) return res.status(404).json({ error: 'Order not found' });
        const review = await repo.getReviewByOrderId(req.params.id);
        res.json({ ...order, hasReview: !!review });
    });

    router.post('/', async (req, res) => {
        const result = await placeOrderUseCase.execute(req.body);
        result.isFailure ? res.status(400).json({ error: result.error }) : res.status(201).json(result.value);
    });

    router.patch('/:id/status', async (req, res) => {
        const { id } = req.params;
        const { status } = req.body;
        const order = await repo.getOrderById(id);
        if (!order) return res.status(404).send('Order not found');
        order.status = status as OrderStatus;
        await repo.saveOrder(order);
        res.json(order);
    });

    router.post('/:id/accept', async (req, res) => {
        const { userId } = req.body;
        const result = await acceptOrderUseCase.execute(req.params.id, userId);
        if (result.isFailure) return res.status(400).json({ error: result.error });
        res.json(result.value);
    });

    return router;
};
