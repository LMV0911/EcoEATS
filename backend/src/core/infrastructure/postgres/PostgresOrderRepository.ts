import { Order, OrderItem } from "../../domain/entities";
import { PostgresBaseRepository } from "./PostgresBaseRepository";
import { OrderRow } from "./types";

export class PostgresOrderRepository extends PostgresBaseRepository {
  public mapOrder(row: OrderRow): Order {
    return {
      id: row.id.toString(),
      customerId: row.customer_id.toString(),
      restaurantId: row.restaurant_id.toString(),
      deliveryAddressId: row.delivery_address_id.toString(),
      subtotal: Number(row.subtotal),
      deliveryFee: Number(row.delivery_fee),
      serviceFee: Number(row.service_fee),
      totalAmount: Number(row.total_amount),
      status: row.status,
      placedAt: row.placed_at,
      restaurantName: row.restaurant_name,
      restaurantAddress: row.restaurant_address,
      restaurantImageUrl: row.restaurant_image_url,
      restaurantLat: row.restaurant_lat
        ? Number(row.restaurant_lat)
        : undefined,
      restaurantLng: row.restaurant_lng
        ? Number(row.restaurant_lng)
        : undefined,
      deliveryLat: row.delivery_lat ? Number(row.delivery_lat) : undefined,
      deliveryLng: row.delivery_lng ? Number(row.delivery_lng) : undefined,
      serialNumber: row.serial_number,
      // Compatibility
      totalPrice: Number(row.total_amount),
      createdAt: row.placed_at,
      clientId: row.customer_id.toString(),
    };
  }

  async getOrders(): Promise<Order[]> {
    const res = await this.pool.query(`
            SELECT o.*, r.name as restaurant_name, r.image_url as restaurant_image_url,
                   ra.latitude as restaurant_lat, ra.longitude as restaurant_lng,
                   a.latitude as delivery_lat, a.longitude as delivery_lng,
                   COALESCE(ra.line1 || ', ' || ra.city, ra.line1) as restaurant_address,
                   COALESCE(a.line1 || ', ' || a.city, a.line1) as delivery_address
            FROM orders o
            LEFT JOIN restaurants r ON o.restaurant_id = r.id
            LEFT JOIN addresses ra ON r.address_id = ra.id
            LEFT JOIN addresses a ON o.delivery_address_id = a.id
        `);

    const orders = res.rows.map((row) => this.mapOrder(row));

    if (orders.length > 0) {
      const orderIds = orders.map((o) => parseInt(o.id));
      const itemsRes = await this.pool.query(
        "SELECT * FROM order_items WHERE order_id = ANY($1::int[])",
        [orderIds],
      );

      const itemsByOrderId = itemsRes.rows.reduce(
        (acc, row) => {
          const orderId = row.order_id.toString();
          if (!acc[orderId]) acc[orderId] = [];
          acc[orderId].push({
            id: row.id ? row.id.toString() : Math.random().toString(),
            orderId,
            menuItemId: row.menu_item_id.toString(),
            itemNameSnapshot: row.item_name_snapshot,
            unitPriceSnapshot: Number(row.unit_price_snapshot),
            quantity: row.quantity,
            lineTotal: Number(row.line_total),
          });
          return acc;
        },
        {} as Record<string, OrderItem[]>,
      );

      orders.forEach((o) => {
        o.items = itemsByOrderId[o.id] || [];
      });
    }

    return orders;
  }

  async getOrderById(id: string): Promise<Order | null> {
    const res = await this.pool.query(
      "SELECT o.*, r.name as restaurant_name FROM orders o LEFT JOIN restaurants r ON o.restaurant_id = r.id WHERE o.id = $1",
      [id],
    );
    if (!res.rows[0]) return null;
    const order = this.mapOrder(res.rows[0]);
    const itemsRes = await this.pool.query(
      "SELECT * FROM order_items WHERE order_id = $1",
      [id],
    );
    order.items = itemsRes.rows.map(
      (row) =>
        ({
          id: row.id?.toString(),
          orderId: row.order_id.toString(),
          menuItemId: row.menu_item_id.toString(),
          itemNameSnapshot: row.item_name_snapshot,
          unitPriceSnapshot: parseFloat(row.unit_price_snapshot),
          quantity: row.quantity,
          lineTotal: parseFloat(row.line_total),
        }) as OrderItem,
    );
    return order;
  }

  async saveOrder(order: Order): Promise<void> {
    await this.pool.query(
      "INSERT INTO orders (id, customer_id, restaurant_id, delivery_address_id, subtotal, delivery_fee, service_fee, total_amount, status, serial_number) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) ON CONFLICT (id) DO UPDATE SET status = $9, serial_number = $10",
      [
        order.id,
        order.customerId,
        order.restaurantId,
        order.deliveryAddressId,
        order.subtotal,
        order.deliveryFee,
        order.serviceFee,
        order.totalAmount,
        order.status,
        order.serialNumber,
      ],
    );

    if (order.items && order.items.length > 0) {
      await this.pool.query("DELETE FROM order_items WHERE order_id = $1", [
        order.id,
      ]);

      for (const item of order.items) {
        await this.pool.query(
          "INSERT INTO order_items (order_id, menu_item_id, item_name_snapshot, unit_price_snapshot, quantity, line_total) VALUES ($1, $2, $3, $4, $5, $6)",
          [
            order.id,
            item.menuItemId,
            item.itemNameSnapshot,
            item.unitPriceSnapshot,
            item.quantity,
            item.lineTotal,
          ],
        );
      }
    }
  }

  async getCourierEarnings(userId: string): Promise<number> {
    const res = await this.pool.query(
      `
            SELECT COALESCE(SUM(o.delivery_fee), 0) as total_earnings
            FROM deliveries d
            JOIN orders o ON d.order_id = o.id
            JOIN couriers c ON d.courier_id = c.id
            WHERE c.user_id = $1 AND d.status = 'delivered'
        `,
      [userId],
    );
    return parseFloat(res.rows[0].total_earnings);
  }
}
