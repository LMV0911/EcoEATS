import { IRepository } from '../application/ports';
import { MenuItem, Order, User, Restaurant, Review } from '../domain/entities';
import { MemoryStore } from './memory/MemoryStore';
import { InMemoryMenuItemRepository } from './memory/InMemoryMenuItemRepository';
import { InMemoryUserRepository } from './memory/InMemoryUserRepository';
import { InMemoryRestaurantRepository } from './memory/InMemoryRestaurantRepository';
import { InMemoryOrderRepository } from './memory/InMemoryOrderRepository';
import { InMemoryReviewRepository } from './memory/InMemoryReviewRepository';

export class InMemoryRepository implements IRepository {
    private store: MemoryStore;
    private menuItems: InMemoryMenuItemRepository;
    private users: InMemoryUserRepository;
    private restaurants: InMemoryRestaurantRepository;
    private orders: InMemoryOrderRepository;
    private reviews: InMemoryReviewRepository;

    constructor() {
        this.store = new MemoryStore();
        this.menuItems = new InMemoryMenuItemRepository(this.store);
        this.users = new InMemoryUserRepository(this.store);
        this.restaurants = new InMemoryRestaurantRepository(this.store);
        this.orders = new InMemoryOrderRepository(this.store);
        this.reviews = new InMemoryReviewRepository(this.store);
    }

    // Delegation to sub-repositories
    getDishes(): Promise<MenuItem[]> { return this.menuItems.getDishes(); }
    getDishById(id: string): Promise<MenuItem | null> { return this.menuItems.getDishById(id); }
    saveDish(dish: MenuItem): Promise<void> { return this.menuItems.saveDish(dish); }
    deleteDish(id: string): Promise<void> { return this.menuItems.deleteDish(id); }

    getOrders(): Promise<Order[]> { return this.orders.getOrders(); }
    getOrderById(id: string): Promise<Order | null> { return this.orders.getOrderById(id); }
    saveOrder(order: Order): Promise<void> { return this.orders.saveOrder(order); }

    getUsers(): Promise<User[]> { return this.users.getUsers(); }
    getUserById(id: string): Promise<User | null> { return this.users.getUserById(id); }
    getUserByEmail(email: string): Promise<User | null> { return this.users.getUserByEmail(email); }
    getUserByEmailWithPassword(email: string) { return this.users.getUserByEmailWithPassword(email); }
    saveUser(user: User): Promise<void> { return this.users.saveUser(user); }
    deleteUser(id: string): Promise<void> { return this.users.deleteUser(id); }

    getRestaurants(): Promise<Restaurant[]> { return this.restaurants.getRestaurants(); }
    getRestaurantById(id: string): Promise<Restaurant | null> { return this.restaurants.getRestaurantById(id); }
    getRestaurantsByUserId(userId: string): Promise<Restaurant[]> { return this.restaurants.getRestaurantsByUserId(userId); }
    saveRestaurant(restaurant: Restaurant): Promise<void> { return this.restaurants.saveRestaurant(restaurant); }
    deleteRestaurant(id: string): Promise<void> { return this.restaurants.deleteRestaurant(id); }

    getCourierEarnings(userId: string): Promise<number> { return this.orders.getCourierEarnings(userId); }

    saveReview(orderId: string, restaurantId: string, rating: number, comment?: string) {
        return this.reviews.saveReview(orderId, restaurantId, rating, comment);
    }
    getReviewsByRestaurantId(restaurantId: string): Promise<Review[]> { return this.reviews.getReviewsByRestaurantId(restaurantId); }
    getReviewByOrderId(orderId: string): Promise<Review | null> { return this.reviews.getReviewByOrderId(orderId); }
}
