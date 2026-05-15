import { User } from "../../domain/entities";
import { MemoryBaseRepository } from "./MemoryBaseRepository";

export class InMemoryUserRepository extends MemoryBaseRepository {
  async getUsers(): Promise<User[]> { return [...this.store.users]; }
  
  async getUserById(id: string): Promise<User | null> { 
    return this.store.users.find(u => u.id === id) || null; 
  }

  async getUserByEmail(email: string): Promise<User | null> { 
    return this.store.users.find(u => u.email === email) || null; 
  }

  async getUserByEmailWithPassword(email: string): Promise<(User & { passwordHash: string }) | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    return { ...user, passwordHash: this.store.passwords.get(email) || '' };
  }

  async saveUser(user: User): Promise<void> {
    const index = this.store.users.findIndex(u => u.id === user.id);
    if (index >= 0) this.store.users[index] = user;
    else this.store.users.push(user);
  }

  async deleteUser(id: string): Promise<void> { 
    this.store.users = this.store.users.filter(u => u.id !== id); 
  }
}
