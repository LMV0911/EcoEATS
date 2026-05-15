import { Restaurant } from "../../domain/entities";
import { PostgresBaseRepository } from "./PostgresBaseRepository";
import { RestaurantRow } from "./types";

export class PostgresRestaurantRepository extends PostgresBaseRepository {
  public mapRestaurant = (row: RestaurantRow): Restaurant => ({
    id: row.id.toString(),
    userId: row.user_id.toString(),
    name: row.name,
    cuisineType: row.cuisine_type,
    status: row.status,
    imageUrl: row.image_url,
    rating: row.rating ? Number(row.rating) : 0,
    preparationTimeAvgMin: row.preparation_time_avg_min,
  });

  async getRestaurants(): Promise<Restaurant[]> {
    const res = await this.pool.query(`
            SELECT r.*, u.email as owner_email, COALESCE(a.line1 || ', ' || a.city, a.line1) as address_string
            FROM restaurants r
            JOIN users u ON r.user_id = u.id
            LEFT JOIN addresses a ON r.address_id = a.id
        `);
    return res.rows.map((row) => ({
      ...this.mapRestaurant(row),
      ownerEmail: row.owner_email,
      addressString: row.address_string,
    }));
  }

  async getRestaurantById(id: string): Promise<Restaurant | null> {
    const res = await this.pool.query(
      `
            SELECT r.*, u.email as owner_email, COALESCE(a.line1 || ', ' || a.city, a.line1) as address_string
            FROM restaurants r
            JOIN users u ON r.user_id = u.id
            LEFT JOIN addresses a ON r.address_id = a.id
            WHERE r.id = $1
        `,
      [id],
    );
    if (!res.rows[0]) return null;
    return {
      ...this.mapRestaurant(res.rows[0]),
      ownerEmail: res.rows[0].owner_email,
      addressString: res.rows[0].address_string,
    };
  }

  async getRestaurantsByUserId(userId: string): Promise<Restaurant[]> {
    const res = await this.pool.query(
      `
            SELECT r.*, u.email as owner_email, COALESCE(a.line1 || ', ' || a.city, a.line1) as address_string
            FROM restaurants r
            JOIN users u ON r.user_id = u.id
            LEFT JOIN addresses a ON r.address_id = a.id
            WHERE r.user_id = $1
        `,
      [userId],
    );
    return res.rows.map((row) => ({
      ...this.mapRestaurant(row),
      ownerEmail: row.owner_email,
      addressString: row.address_string,
    }));
  }

  async saveRestaurant(restaurant: Restaurant): Promise<void> {
    await this.pool.query(
      "INSERT INTO restaurants (id, name, description, cuisine_type, image_url, user_id) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO UPDATE SET name = $2, description = $3, cuisine_type = $4, image_url = $5, user_id = $6",
      [
        restaurant.id,
        restaurant.name,
        restaurant.description,
        restaurant.cuisineType,
        restaurant.imageUrl,
        restaurant.userId,
      ],
    );
  }

  async deleteRestaurant(id: string): Promise<void> {
    await this.pool.query("DELETE FROM restaurants WHERE id = $1", [id]);
  }
}
