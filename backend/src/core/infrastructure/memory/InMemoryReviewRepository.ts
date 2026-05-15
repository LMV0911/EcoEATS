import { Review } from "../../domain/entities";
import { MemoryBaseRepository } from "./MemoryBaseRepository";

export class InMemoryReviewRepository extends MemoryBaseRepository {
  async saveReview(orderId: string, restaurantId: string, rating: number, comment?: string): Promise<void> {
    this.store.reviews.push({ 
        id: Math.random().toString(), 
        orderId, 
        restaurantId, 
        rating, 
        comment, 
        createdAt: new Date() 
    });
  }

  async getReviewsByRestaurantId(restaurantId: string): Promise<Review[]> {
    return this.store.reviews.filter(r => r.restaurantId === restaurantId);
  }

  async getReviewByOrderId(orderId: string): Promise<Review | null> {
    return this.store.reviews.find(r => r.orderId === orderId) || null;
  }
}
