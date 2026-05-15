import { Pool } from "pg";
import { IRepository } from "../application/ports";
import { MenuItem, Order, User, Restaurant, Review } from "../domain/entities";
import { PostgresMenuItemRepository } from "./postgres/PostgresMenuItemRepository";
import { PostgresUserRepository } from "./postgres/PostgresUserRepository";
import { PostgresRestaurantRepository } from "./postgres/PostgresRestaurantRepository";
import { PostgresOrderRepository } from "./postgres/PostgresOrderRepository";
import { PostgresReviewRepository } from "./postgres/PostgresReviewRepository";

export class PostgresRepository implements IRepository {
  private pool: Pool;
  private menuItems: PostgresMenuItemRepository;
  private users: PostgresUserRepository;
  private restaurants: PostgresRestaurantRepository;
  private orders: PostgresOrderRepository;
  private reviews: PostgresReviewRepository;

  constructor() {
    this.pool = new Pool({
      connectionString:
        process.env.DATABASE_URL ||
        "postgres://ecoeats:ecoeats_password@localhost:5432/ecoeats_db",
    });

    this.menuItems = new PostgresMenuItemRepository(this.pool);
    this.users = new PostgresUserRepository(this.pool);
    this.restaurants = new PostgresRestaurantRepository(this.pool);
    this.orders = new PostgresOrderRepository(this.pool);
    this.reviews = new PostgresReviewRepository(this.pool);
  }

  // DELEGATION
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

  getReviewsByRestaurantId(restaurantId: string): Promise<Review[]> { return this.reviews.getReviewsByRestaurantId(restaurantId); }
  getReviewByOrderId(orderId: string): Promise<Review | null> { return this.reviews.getReviewByOrderId(orderId); }
  saveReview(orderId: string, restaurantId: string, rating: number, comment?: string): Promise<void> { 
    return this.reviews.saveReview(orderId, restaurantId, rating, comment); 
  }
}
