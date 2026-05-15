import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { IRepository } from '../core/application/ports';
import { User } from '../core/domain/entities';

const JWT_SECRET = process.env.JWT_SECRET || 'ecoeats_super_secret_key_2026';

export interface AuthRequest extends Request {
    user?: User;
}

interface JwtPayload {
    userId: string;
    role: string;
    fp?: string;
}

export const authenticate = (repo: IRepository) => {
    return async (req: AuthRequest, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ error: 'No token provided' });

        const token = authHeader.split(' ')[1];
        try {
            const decoded = jwt.verify(token, JWT_SECRET) as unknown as JwtPayload;
            
            // Verify Fingerprint (Anti-Hijacking)
            const currentUserAgent = req.headers['user-agent'] as string;
            if (decoded.fp && decoded.fp !== 'no-fingerprint') {
                const isFpValid = bcrypt.compareSync(currentUserAgent, decoded.fp);
                if (!isFpValid) return res.status(401).json({ error: 'Security breach: token used from a different device/context' });
            }

            // Check fresh data from server/DB to avoid stale JWT info
            const freshUser = await repo.getUserById(decoded.userId);
            if (!freshUser || !freshUser.isActive) {
                return res.status(401).json({ error: 'User no longer exists or is inactive' });
            }

            req.user = freshUser;
            next();
        } catch (err) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }
    };
};

export const authorize = (roles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
        }

        next();
    };
};
