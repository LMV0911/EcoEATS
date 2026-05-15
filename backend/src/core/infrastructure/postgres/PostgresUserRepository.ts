import { User } from "../../domain/entities";
import { PostgresBaseRepository } from "./PostgresBaseRepository";
import { UserRow } from "./types";

export class PostgresUserRepository extends PostgresBaseRepository {
  public mapUser = (row: UserRow): User => ({
    id: row.id.toString(),
    email: row.email,
    phone: row.phone,
    role: row.role,
    isActive: row.is_active,
  });

  async getUsers(): Promise<User[]> {
    const res = await this.pool.query("SELECT * FROM users");
    return res.rows.map(this.mapUser);
  }

  async getUserById(id: string): Promise<User | null> {
    const res = await this.pool.query("SELECT * FROM users WHERE id = $1", [
      id,
    ]);
    return res.rows[0] ? this.mapUser(res.rows[0]) : null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const res = await this.pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return res.rows[0] ? this.mapUser(res.rows[0]) : null;
  }

  async getUserByEmailWithPassword(
    email: string,
  ): Promise<(User & { passwordHash: string }) | null> {
    const res = await this.pool.query(
      "SELECT * FROM users WHERE email = $1 AND is_active = true",
      [email],
    );
    if (!res.rows[0]) return null;
    return {
      ...this.mapUser(res.rows[0]),
      passwordHash: res.rows[0].password_hash,
    };
  }

  async saveUser(user: User): Promise<void> {
    await this.pool.query(
      "INSERT INTO users (id, email, phone, role, is_active) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO UPDATE SET email = $2, phone = $3, role = $4, is_active = $5",
      [user.id, user.email, user.phone, user.role, user.isActive],
    );
  }

  async deleteUser(id: string): Promise<void> {
    await this.pool.query("DELETE FROM users WHERE id = $1", [id]);
  }
}
