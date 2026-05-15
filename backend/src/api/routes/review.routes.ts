import { Router } from 'express';
import { IRepository } from '../../core/application/ports';
import { SaveReviewUseCase } from '../../core/application/usecases/SaveReviewUseCase';

export const createReviewRouter = (repo: IRepository) => {
    const router = Router();
    const saveReviewUseCase = new SaveReviewUseCase(repo);

    router.post('/', async (req, res) => {
        const result = await saveReviewUseCase.execute(req.body);
        result.isFailure ? res.status(400).json({ error: result.error }) : res.json(result.value);
    });

    return router;
};
