import { MenuItem } from "../../domain/entities";
import { PostgresBaseRepository } from "./PostgresBaseRepository";
import { MenuItemRow } from "./types";

export class PostgresMenuItemRepository extends PostgresBaseRepository {
  public mapMenuItem = (row: MenuItemRow): MenuItem => ({
    id: row.id.toString(),
    categoryId: row.category_id.toString(),
    name: row.name,
    description: row.description,
    price: Number(row.price),
    isAvailable: row.is_available,
    stock: row.stock || 0,
    imageUrl: row.image_url,
    calories: row.calories,
  });

  async getDishes(): Promise<MenuItem[]> {
    const res = await this.pool.query(`
            SELECT mi.*, m.restaurant_id 
            FROM menu_items mi
            JOIN menu_categories mc ON mi.category_id = mc.id
            JOIN menus m ON mc.menu_id = m.id
        `);
    return res.rows.map((row) => ({
      ...this.mapMenuItem(row),
      restaurantId: row.restaurant_id.toString(),
    }));
  }

  async getDishById(id: string): Promise<MenuItem | null> {
    const res = await this.pool.query(
      "SELECT * FROM menu_items WHERE id = $1",
      [id],
    );
    return res.rows[0] ? this.mapMenuItem(res.rows[0]) : null;
  }

  async saveDish(dish: MenuItem): Promise<void> {
    await this.pool.query(
      "INSERT INTO menu_items (id, category_id, name, description, price, is_available, stock, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO UPDATE SET name = $3, description = $4, price = $5, is_available = $6, stock = $7, image_url = $8",
      [
        dish.id,
        dish.categoryId,
        dish.name,
        dish.description,
        dish.price,
        dish.isAvailable,
        dish.stock,
        dish.imageUrl,
      ],
    );
  }

  async deleteDish(id: string): Promise<void> {
    await this.pool.query("DELETE FROM menu_items WHERE id = $1", [id]);
  }
}
