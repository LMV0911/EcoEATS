"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthLoginUseCase = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const result_1 = require("../../domain/result");
const JWT_SECRET = process.env.JWT_SECRET || 'ecoeats_super_secret_key_2026';
class AuthLoginUseCase {
    constructor(repository) {
        this.repository = repository;
    }
    async execute(email, password) {
        if (!email || !password) {
            return (0, result_1.fail)('Email and password are required');
        }
        const userWithPassword = await this.repository.getUserByEmailWithPassword(email);
        // Early return pattern
        if (!userWithPassword) {
            return (0, result_1.fail)('Invalid credentials');
        }
        const isPasswordCorrect = await bcrypt_1.default.compare(password, userWithPassword.passwordHash);
        if (!isPasswordCorrect) {
            return (0, result_1.fail)('Invalid credentials');
        }
        const { passwordHash, ...userWithoutPassword } = userWithPassword;
        const token = jsonwebtoken_1.default.sign({ userId: userWithoutPassword.id, role: userWithoutPassword.role }, JWT_SECRET, { expiresIn: '24h' });
        return (0, result_1.ok)({
            token,
            user: userWithoutPassword
        });
    }
}
exports.AuthLoginUseCase = AuthLoginUseCase;
