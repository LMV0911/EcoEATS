import bcrypt from "bcrypt";
import {
  MenuItem,
  Order,
  User,
  Restaurant,
  Review,
} from "../../domain/entities";
import {
  SEED_USERS,
  SEED_RESTAURANTS,
  SEED_DISHES,
  SEED_ORDERS,
  SEED_REVIEWS,
} from "../shared/SeedData";

export class MemoryStore {
  public dishes: MenuItem[] = [];
  public orders: Order[] = [];
  public users: User[] = [];
  public restaurants: Restaurant[] = [];
  public reviews: Review[] = [];
  public passwords: Map<string, string> = new Map();

  constructor() {
    this.seed();
  }

  private seed() {
    this.users = [...SEED_USERS];
    this.restaurants = [...SEED_RESTAURANTS];
    this.dishes = [...SEED_DISHES];
    this.orders = [...SEED_ORDERS];
    this.reviews = [...SEED_REVIEWS];

    // MDP "password123"
    const DEFAULT_PWD = bcrypt.hashSync("password123", 10);
    this.users.forEach((u) => this.passwords.set(u.email, DEFAULT_PWD));
  }
}
