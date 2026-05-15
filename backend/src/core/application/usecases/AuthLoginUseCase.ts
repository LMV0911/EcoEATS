import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { IRepository } from '../ports';
import { Result, ok, fail } from '../../domain/result';
import { User } from '../../domain/entities';

const JWT_SECRET = process.env.JWT_SECRET || 'ecoeats_super_secret_key_2026';

export interface LoginResponse {
    token: string;
    user: User;
}

export class AuthLoginUseCase {
    constructor(private readonly repository: IRepository) {}

    async execute(email: string, password: string, userAgent?: string): Promise<Result<LoginResponse, string>> {
        if (!email || !password) {
            return fail('Email and password are required');
        }

        const userWithPassword = await this.repository.getUserByEmailWithPassword(email);
        
        // Early return pattern
        if (!userWithPassword) {
            return fail('Invalid credentials');
        }

        const isPasswordCorrect = await bcrypt.compare(password, userWithPassword.passwordHash);
        if (!isPasswordCorrect) {
            return fail('Invalid credentials');
        }

        const { passwordHash, ...userWithoutPassword } = userWithPassword;
        
        // Anti-hijacking: bind token to user agent
        const fingerprint = userAgent ? bcrypt.hashSync(userAgent, 2) : 'no-fingerprint';

        const token = jwt.sign(
            { 
                userId: userWithoutPassword.id, 
                role: userWithoutPassword.role,
                fp: fingerprint 
            },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        return ok({
            token,
            user: userWithoutPassword as User
        });
    }
}
