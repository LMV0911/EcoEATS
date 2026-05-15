import { Restaurant } from "../../domain/entities";
import { MemoryBaseRepository } from "./MemoryBaseRepository";

export class InMemoryRestaurantRepository extends MemoryBaseRepository {
  async getRestaurants(): Promise<Restaurant[]> { return [...this.store.restaurants]; }
  
  async getRestaurantById(id: string): Promise<Restaurant | null> {
    return this.store.restaurants.find(r => r.id === id) || null;
  }
  
  async getRestaurantsByUserId(userId: string): Promise<Restaurant[]> {
    return this.store.restaurants.filter(r => r.userId === userId);
  }

  async saveRestaurant(restaurant: Restaurant): Promise<void> {
    const index = this.store.restaurants.findIndex(r => r.id === restaurant.id);
    if (index >= 0) this.store.restaurants[index] = restaurant;
    else this.store.restaurants.push(restaurant);
  }

  async deleteRestaurant(id: string): Promise<void> { 
    this.store.restaurants = this.store.restaurants.filter(r => r.id !== id); 
  }
}
