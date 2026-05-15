import { Order } from "../../domain/entities";
import { MemoryBaseRepository } from "./MemoryBaseRepository";

export class InMemoryOrderRepository extends MemoryBaseRepository {
  async getOrders(): Promise<Order[]> { return [...this.store.orders]; }
  
  async getOrderById(id: string): Promise<Order | null> { 
    return this.store.orders.find(o => o.id === id) || null; 
  }

  async saveOrder(order: Order): Promise<void> {
    const index = this.store.orders.findIndex(o => o.id === order.id);
    if (index >= 0) this.store.orders[index] = order;
    else this.store.orders.push(order);
  }

  async getCourierEarnings(userId: string): Promise<number> { return 0; }
}
