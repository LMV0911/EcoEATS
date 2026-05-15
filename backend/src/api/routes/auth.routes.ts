import { Router } from 'express';
import { AuthLoginUseCase } from '../../core/application/usecases/AuthLoginUseCase';
import { IRepository } from '../../core/application/ports';

export const createAuthRouter = (repo: IRepository) => {
    const router = Router();
    const authLoginUseCase = new AuthLoginUseCase(repo);

    router.post('/login', async (req, res) => {
        const { email, password } = req.body;
        const userAgent = req.headers['user-agent'] as string;
        const result = await authLoginUseCase.execute(email, password, userAgent);

        if (result.isFailure) {
            const statusCode = result.error.includes('required') ? 400 : 401;
            return res.status(statusCode).json({ error: result.error });
        }

        res.json(result.value);
    });

    return router;
};
