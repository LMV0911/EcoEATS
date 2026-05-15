"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const multer_1 = __importDefault(require("multer"));
const repository_1 = require("./src/core/infrastructure/repository");
const postgresRepository_1 = require("./src/core/infrastructure/postgresRepository");
const AuthLoginUseCase_1 = require("./src/core/application/usecases/AuthLoginUseCase");
const PlaceOrderUseCase_1 = require("./src/core/application/usecases/PlaceOrderUseCase");
const SaveReviewUseCase_1 = require("./src/core/application/usecases/SaveReviewUseCase");
const GetRestaurantDetailsUseCase_1 = require("./src/core/application/usecases/GetRestaurantDetailsUseCase");
const AcceptOrderUseCase_1 = require("./src/core/application/usecases/AcceptOrderUseCase");
// Charge manuellement le .env si présent dans le dossier backend ou racine
const envPath = fs_1.default.existsSync('.env') ? '.env' : path_1.default.join(__dirname, '.env');
if (fs_1.default.existsSync(envPath)) {
    require('dotenv').config({ path: envPath });
}
// MULTER CONFIG
const uploadDir = 'uploads';
if (!fs_1.default.existsSync(uploadDir)) {
    fs_1.default.mkdirSync(uploadDir);
}
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({ storage });
const usePostgres = !!process.env.DATABASE_URL;
const repo = usePostgres ? new postgresRepository_1.PostgresRepository() : new repository_1.InMemoryRepository();
console.log('BACKEND CONFIG');
console.log(`Working Directory: ${process.cwd()}`);
console.log(`DATABASE_URL set: ${usePostgres}`);
console.log(`Using repository: ${usePostgres ? 'PostgreSQL' : 'In-Memory'}`);
// Initialize Use Cases
const authLoginUseCase = new AuthLoginUseCase_1.AuthLoginUseCase(repo);
const placeOrderUseCase = new PlaceOrderUseCase_1.PlaceOrderUseCase(repo);
const saveReviewUseCase = new SaveReviewUseCase_1.SaveReviewUseCase(repo);
const getRestaurantDetailsUseCase = new GetRestaurantDetailsUseCase_1.GetRestaurantDetailsUseCase(repo);
const acceptOrderUseCase = new AcceptOrderUseCase_1.AcceptOrderUseCase(repo);
const app = (0, express_1.default)();
const port = 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/uploads', express_1.default.static('uploads'));
// UPLOAD ENDPOINT
app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file)
        return res.status(400).json({ error: 'No file uploaded' });
    const imageUrl = `http://localhost:3001/uploads/${req.file.filename}`;
    res.json({ imageUrl });
});
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const result = await authLoginUseCase.execute(email, password);
    if (result.isFailure) {
        const statusCode = result.error.includes('required') ? 400 : 401;
        return res.status(statusCode).json({ error: result.error });
    }
    res.json(result.value);
});
app.get('/api/dishes', async (req, res) => {
    const dishes = await repo.getDishes();
    res.json(dishes);
});
app.post('/api/dishes', async (req, res) => {
    const dish = req.body;
    if (!dish.id)
        dish.id = Math.floor(Math.random() * 1000000).toString();
    await repo.saveDish(dish);
    res.status(201).json(dish);
});
app.put('/api/dishes/:id', async (req, res) => {
    const dish = req.body;
    dish.id = req.params.id;
    await repo.saveDish(dish);
    res.json(dish);
});
app.delete('/api/dishes/:id', async (req, res) => {
    await repo.deleteDish(req.params.id);
    res.status(204).send();
});
app.get('/api/restaurants/:id/dishes', async (req, res) => {
    const dishes = await repo.getDishes();
    const restaurantDishes = dishes.filter(d => d.restaurantId === req.params.id);
    res.json(restaurantDishes);
});
app.get('/api/orders', async (req, res) => res.json(await repo.getOrders()));
app.get('/api/orders/:id', async (req, res) => {
    const order = await repo.getOrderById(req.params.id);
    if (!order)
        return res.status(404).json({ error: 'Order not found' });
    const review = await repo.getReviewByOrderId(req.params.id);
    res.json({ ...order, hasReview: !!review });
});
app.get('/api/restaurants', async (req, res) => {
    const restaurants = await repo.getRestaurants();
    console.log(`[API] Found ${restaurants.length} restaurants`);
    res.json(restaurants);
});
app.get('/api/restaurants/:idOrSlug', async (req, res) => {
    const result = await getRestaurantDetailsUseCase.execute(req.params.idOrSlug);
    if (result.isFailure) {
        return res.status(404).json({ error: result.error });
    }
    res.json(result.value);
});
app.post('/api/orders', async (req, res) => {
    const result = await placeOrderUseCase.execute(req.body);
    result.isFailure ? res.status(400).json({ error: result.error }) : res.status(201).json(result.value);
});
app.patch('/api/orders/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const order = await repo.getOrderById(id);
    if (!order)
        return res.status(404).send('Order not found');
    order.status = status;
    await repo.saveOrder(order);
    res.json(order);
});
app.post('/api/orders/:id/accept', async (req, res) => {
    const { userId } = req.body;
    const result = await acceptOrderUseCase.execute(req.params.id, userId);
    if (result.isFailure)
        return res.status(400).json({ error: result.error });
    res.json(result.value);
});
app.get('/api/users', async (req, res) => {
    const users = await repo.getUsers();
    res.json(users);
});
app.get('/api/users/:id', async (req, res) => {
    const user = await repo.getUserById(req.params.id);
    res.json(user);
});
app.patch('/api/users/:id/status', async (req, res) => {
    const { id } = req.params;
    const { isActive } = req.body;
    const user = await repo.getUserById(id);
    if (!user)
        return res.status(404).send('User not found');
    user.isActive = isActive;
    await repo.saveUser(user);
    res.json(user);
});
app.put('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    const userData = req.body;
    userData.id = id;
    await repo.saveUser(userData);
    res.json(userData);
});
app.delete('/api/users/:id', async (req, res) => {
    await repo.deleteUser(req.params.id);
    res.status(204).send();
});
app.get('/api/users/:userId/restaurants', async (req, res) => {
    const restaurants = await repo.getRestaurantsByUserId(req.params.userId);
    res.json(restaurants);
});
app.post('/api/restaurants', async (req, res) => {
    const restaurant = req.body;
    if (restaurant.ownerEmail) {
        const user = await repo.getUserByEmail(restaurant.ownerEmail);
        if (user)
            restaurant.userId = user.id;
    }
    if (!restaurant.id)
        restaurant.id = Math.floor(Math.random() * 1000000).toString();
    await repo.saveRestaurant(restaurant);
    res.status(201).json(restaurant);
});
app.put('/api/restaurants/:id', async (req, res) => {
    const restaurant = req.body;
    restaurant.id = req.params.id;
    if (restaurant.ownerEmail) {
        const user = await repo.getUserByEmail(restaurant.ownerEmail);
        if (user)
            restaurant.userId = user.id;
    }
    await repo.saveRestaurant(restaurant);
    res.json(restaurant);
});
app.delete('/api/restaurants/:id', async (req, res) => {
    await repo.deleteRestaurant(req.params.id);
    res.status(204).send();
});
// REVIEWS
app.post('/api/reviews', async (req, res) => {
    const result = await saveReviewUseCase.execute(req.body);
    result.isFailure ? res.status(400).json({ error: result.error }) : res.json(result.value);
});
app.get('/api/restaurants/:id/reviews', async (req, res) => {
    try {
        const reviews = await repo.getReviewsByRestaurantId(req.params.id);
        res.json(reviews);
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch reviews' });
    }
});
app.get('/api/users/:userId/orders', async (req, res) => {
    const orders = await repo.getOrders();
    const userOrders = orders.filter(o => o.customerId === req.params.userId || o.clientId === req.params.userId);
    res.json(userOrders);
});
app.get('/api/restaurants/:restaurantId/orders', async (req, res) => {
    const orders = await repo.getOrders();
    const filteredOrders = orders.filter(o => o.restaurantId === req.params.restaurantId);
    res.json(filteredOrders);
});
app.get('/api/admin/stats', async (req, res) => {
    const users = await repo.getUsers();
    const restaurants = await repo.getRestaurants();
    const orders = await repo.getOrders();
    res.json({
        usersCount: users.length,
        restaurantsCount: restaurants.length,
        couriersCount: users.filter(u => u.role === 'courier').length,
        ordersCount: orders.length
    });
});
app.get('/api/couriers/:userId/earnings', async (req, res) => {
    const earnings = await repo.getCourierEarnings(req.params.userId);
    res.json({ earnings });
});
app.listen(port, '0.0.0.0', () => {
    console.log(`Backend EcoEATS running at http://localhost:${port}`);
});
