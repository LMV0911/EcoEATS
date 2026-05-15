import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { InMemoryRepository } from './src/core/infrastructure/InMemoryRepository';
import { PostgresRepository } from './src/core/infrastructure/postgresRepository';
import { IRepository } from './src/core/application/ports';

// Routers
import { createAuthRouter } from './src/api/routes/auth.routes';
import { createDishRouter } from './src/api/routes/dish.routes';
import { createRestaurantRouter } from './src/api/routes/restaurant.routes';
import { createOrderRouter } from './src/api/routes/order.routes';
import { createUserRouter } from './src/api/routes/user.routes';
import { createReviewRouter } from './src/api/routes/review.routes';
import { createAdminRouter } from './src/api/routes/admin.routes';
import { createUploadRouter } from './src/api/routes/upload.routes';
import { createCourierRouter } from './src/api/routes/courier.routes';

// Env initialization
const envPath = fs.existsSync('.env') ? '.env' : path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
    require('dotenv').config({ path: envPath });
}

// Repository selection
const dbType = process.env.DB_TYPE?.toLowerCase();
const usePostgres = dbType === 'postgres' || (dbType !== 'memory' && !!process.env.DATABASE_URL);
const repo: IRepository = usePostgres ? new PostgresRepository() : new InMemoryRepository();

console.log('--- EcoEATS Backend Initialization ---');
console.log(`Working Directory: ${process.cwd()}`);
console.log(`Database Mode: ${usePostgres ? 'POSTGRESQL' : 'IN-MEMORY'}`);
if (dbType) console.log(`Forced by DB_TYPE: ${dbType}`);

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', createAuthRouter(repo));
app.use('/api/dishes', createDishRouter(repo));
app.use('/api/restaurants', createRestaurantRouter(repo));
app.use('/api/orders', createOrderRouter(repo));
app.use('/api/users', createUserRouter(repo));
app.use('/api/reviews', createReviewRouter(repo));
app.use('/api/admin', createAdminRouter(repo));
app.use('/api/couriers', createCourierRouter(repo));
app.use('/api/upload', createUploadRouter());

// Global Error Handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('--- INTERNAL SERVER ERROR ---');
    console.error(err);
    res.status(500).json({ 
        error: 'Internal Server Error', 
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Backend EcoEATS running at http://localhost:${port}`);
});
