import { MenuItem } from "../../domain/entities";
import { MemoryBaseRepository } from "./MemoryBaseRepository";

export class InMemoryMenuItemRepository extends MemoryBaseRepository {
  async getDishes(): Promise<MenuItem[]> { return [...this.store.dishes]; }
  
  async getDishById(id: string): Promise<MenuItem | null> { 
    return this.store.dishes.find(d => d.id === id) || null; 
  }

  async saveDish(dish: MenuItem): Promise<void> {
    const index = this.store.dishes.findIndex(d => d.id === dish.id);
    if (index >= 0) this.store.dishes[index] = dish;
    else this.store.dishes.push(dish);
  }

  async deleteDish(id: string): Promise<void> { 
    this.store.dishes = this.store.dishes.filter(d => d.id !== id); 
  }
}
