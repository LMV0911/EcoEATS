import { Router } from 'express';
import { IRepository } from '../../core/application/ports';
import { authenticate, authorize, AuthRequest } from '../security';

export const createCourierRouter = (repo: IRepository) => {
    const router = Router();

    // Protection : seul le coursier lui-même ou un admin peut voir ses gains
    router.get('/:userId/earnings', authenticate(repo), authorize(['admin', 'courier']), async (req: AuthRequest, res) => {
        const { userId } = req.params;
        
        // Sécurité supplémentaire : un coursier ne peut voir que ses propres gains
        if (req.user?.role === 'courier' && req.user.id !== (userId as string)) {
            return res.status(403).json({ error: 'Forbidden: you can only see your own earnings' });
        }

        const earnings = await repo.getCourierEarnings(userId as string);
        res.json({ earnings });
    });

    return router;
};
