"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryRepository = void 0;
class InMemoryRepository {
    constructor() {
        this.dishes = [];
        this.orders = [];
        this.users = [];
        this.restaurants = [];
        this.reviews = [];
        this.passwords = new Map();
        this.users = [
            { id: '1', email: 'demo@ecoeats.fr', phone: '0601020304', role: 'customer', isActive: true },
            { id: '2', email: 'resto@ecoeats.fr', phone: '0605060708', role: 'restaurant_admin', isActive: true }
        ];
        this.passwords.set('demo@ecoeats.fr', '$2b$10$Xm.7lP.8pD9L1vPzQ7fEueeJ1.r8Xq9.W.U6v4S1Z4vQ8jFz9.m9.');
        this.passwords.set('resto@ecoeats.fr', '$2b$10$Xm.7lP.8pD9L1vPzQ7fEueeJ1.r8Xq9.W.U6v4S1Z4vQ8jFz9.m9.');
        this.restaurants = [
            {
                id: '1',
                userId: '2',
                name: 'Le Petit Bio (In-Memory)',
                cuisineType: 'Healthy',
                status: 'active',
                imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
                rating: 4.5,
                preparationTimeAvgMin: 15
            }
        ];
        this.dishes = [
            { id: '1', categoryId: '1', restaurantId: '1', name: 'Salade de Saison', description: 'Produits frais et locaux', price: 12.5, isAvailable: true, stock: 10, imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' }
        ];
    }
    async getDishes() { return [...this.dishes]; }
    async getDishById(id) { return this.dishes.find(d => d.id === id) || null; }
    async saveDish(dish) {
        const index = this.dishes.findIndex(d => d.id === dish.id);
        if (index >= 0)
            this.dishes[index] = dish;
        else
            this.dishes.push(dish);
    }
    async deleteDish(id) { this.dishes = this.dishes.filter(d => d.id !== id); }
    async getOrders() { return [...this.orders]; }
    async getOrderById(id) { return this.orders.find(o => o.id === id) || null; }
    async saveOrder(order) {
        const index = this.orders.findIndex(o => o.id === order.id);
        if (index >= 0)
            this.orders[index] = order;
        else
            this.orders.push(order);
    }
    async getUsers() { return [...this.users]; }
    async getUserById(id) { return this.users.find(u => u.id === id) || null; }
    async getUserByEmail(email) { return this.users.find(u => u.email === email) || null; }
    async getUserByEmailWithPassword(email) {
        const user = await this.getUserByEmail(email);
        if (!user)
            return null;
        return { ...user, passwordHash: this.passwords.get(email) || '' };
    }
    async saveUser(user) {
        const index = this.users.findIndex(u => u.id === user.id);
        if (index >= 0)
            this.users[index] = user;
        else
            this.users.push(user);
    }
    async deleteUser(id) { this.users = this.users.filter(u => u.id !== id); }
    async getRestaurants() { return [...this.restaurants]; }
    async getRestaurantsByUserId(userId) {
        return this.restaurants.filter(r => r.userId === userId);
    }
    async saveRestaurant(restaurant) {
        const index = this.restaurants.findIndex(r => r.id === restaurant.id);
        if (index >= 0)
            this.restaurants[index] = restaurant;
        else
            this.restaurants.push(restaurant);
    }
    async deleteRestaurant(id) { this.restaurants = this.restaurants.filter(r => r.id !== id); }
    async getCourierEarnings(userId) { return 0; }
    async saveReview(orderId, restaurantId, rating, comment) {
        this.reviews.push({ id: Math.random().toString(), orderId, restaurantId, rating, comment, createdAt: new Date() });
    }
    async getReviewsByRestaurantId(restaurantId) {
        return this.reviews.filter(r => r.restaurantId === restaurantId);
    }
    async getReviewByOrderId(orderId) {
        return this.reviews.find(r => r.orderId === orderId) || null;
    }
}
exports.InMemoryRepository = InMemoryRepository;
