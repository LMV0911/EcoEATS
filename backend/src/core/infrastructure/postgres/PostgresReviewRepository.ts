import { Review } from "../../domain/entities";
import { PostgresBaseRepository } from "./PostgresBaseRepository";

export class PostgresReviewRepository extends PostgresBaseRepository {
  async getReviewsByRestaurantId(restaurantId: string): Promise<Review[]> {
    const res = await this.pool.query(
      `
            SELECT r.*, u.email 
            FROM reviews r
            JOIN orders o ON r.order_id = o.id
            JOIN users u ON o.customer_id = u.id
            WHERE r.restaurant_id = $1
            ORDER BY r.created_at DESC
        `,
      [restaurantId],
    );
    return res.rows.map((row) => ({
      id: row.id.toString(),
      orderId: row.order_id.toString(),
      restaurantId: row.restaurant_id.toString(),
      rating: row.rating,
      comment: row.comment,
      createdAt: row.created_at,
      email: row.email,
    }));
  }

  async getReviewByOrderId(orderId: string): Promise<Review | null> {
    const res = await this.pool.query(
      "SELECT * FROM reviews WHERE order_id = $1",
      [orderId],
    );
    if (!res.rows[0]) return null;
    const row = res.rows[0];
    return {
      id: row.id.toString(),
      orderId: row.order_id.toString(),
      restaurantId: row.restaurant_id.toString(),
      rating: row.rating,
      comment: row.comment,
      createdAt: row.created_at,
    };
  }

  async saveReview(
    orderId: string,
    restaurantId: string,
    rating: number,
    comment?: string,
  ): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");

      // 1. Insert review
      await client.query(
        `
                INSERT INTO reviews (order_id, restaurant_id, rating, comment)
                VALUES ($1, $2, $3, $4)
                ON CONFLICT (order_id) DO UPDATE SET rating = $3, comment = $4
            `,
        [orderId, restaurantId, rating, comment],
      );

      // 2. Recalculate restaurant rating
      const avgRes = await client.query(
        "SELECT AVG(rating) as avg_rating FROM reviews WHERE restaurant_id = $1",
        [restaurantId],
      );
      const newAvg = avgRes.rows[0].avg_rating
        ? Number(avgRes.rows[0].avg_rating).toFixed(1)
        : "0.0";

      // 3. Update restaurant
      await client.query("UPDATE restaurants SET rating = $1 WHERE id = $2", [
        newAvg,
        restaurantId,
      ]);

      await client.query("COMMIT");
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    } finally {
      client.release();
    }
  }
}
