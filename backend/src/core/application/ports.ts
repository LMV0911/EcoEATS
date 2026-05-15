import { MenuItem, Order, User, Restaurant, Review } from '../domain/entities';

export interface IRepository {
    // Dishes (Menu Items)
    getDishes(): Promise<MenuItem[]>;
    getDishById(id: string): Promise<MenuItem | null>;
    saveDish(dish: MenuItem): Promise<void>;
    deleteDish(id: string): Promise<void>;

    // Orders
    getOrders(): Promise<Order[]>;
    getOrderById(id: string): Promise<Order | null>;
    saveOrder(order: Order): Promise<void>;

    // Users
    getUsers(): Promise<User[]>;
    getUserById(id: string): Promise<User | null>;
    getUserByEmail(email: string): Promise<User | null>;
    getUserByEmailWithPassword(email: string): Promise<(User & { passwordHash: string }) | null>;
    saveUser(user: User): Promise<void>;
    deleteUser(id: string): Promise<void>;

    // Restaurants
    getRestaurants(): Promise<Restaurant[]>;
    getRestaurantById(id: string): Promise<Restaurant | null>;
    getRestaurantsByUserId(userId: string): Promise<Restaurant[]>;
    saveRestaurant(restaurant: Restaurant): Promise<void>;
    deleteRestaurant(id: string): Promise<void>;

    // Couriers
    getCourierEarnings(userId: string): Promise<number>;
    saveReview(orderId: string, restaurantId: string, rating: number, comment?: string): Promise<void>;
    getReviewsByRestaurantId(restaurantId: string): Promise<Review[]>;
    getReviewByOrderId(orderId: string): Promise<Review | null>;
}
