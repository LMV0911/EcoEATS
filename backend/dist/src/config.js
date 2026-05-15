"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTTP_STATUS = exports.CONFIG = void 0;
exports.CONFIG = {
    PORT: 3001,
    JWT_SECRET: process.env.JWT_SECRET || 'ecoeats_super_secret_key_2026',
    UPLOAD_DIR: 'uploads',
    DEFAULT_ADDRESS_ID: "1",
    DELIVERY_FEE: 2.50
};
exports.HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
};
