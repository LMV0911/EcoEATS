"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresRepository = void 0;
const pg_1 = require("pg");
class PostgresRepository {
    constructor() {
        this.mapMenuItem = (row) => ({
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
        this.mapUser = (row) => ({
            id: row.id.toString(),
            email: row.email,
            phone: row.phone,
            role: row.role,
            isActive: row.is_active,
        });
        this.mapRestaurant = (row) => ({
            id: row.id.toString(),
            userId: row.user_id.toString(),
            name: row.name,
            cuisineType: row.cuisine_type,
            status: row.status,
            imageUrl: row.image_url,
            rating: row.rating ? Number(row.rating) : 0,
            preparationTimeAvgMin: row.preparation_time_avg_min,
        });
        this.pool = new pg_1.Pool({
            connectionString: process.env.DATABASE_URL ||
                "postgres://ecoeats:ecoeats_password@localhost:5432/ecoeats_db",
        });
    }
    mapOrder(row) {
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
    async getDishes() {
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
    async getDishById(id) {
        const res = await this.pool.query("SELECT * FROM menu_items WHERE id = $1", [id]);
        return res.rows[0] ? this.mapMenuItem(res.rows[0]) : null;
    }
    async saveDish(dish) {
        await this.pool.query("INSERT INTO menu_items (id, category_id, name, description, price, is_available, stock, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO UPDATE SET name = $3, description = $4, price = $5, is_available = $6, stock = $7, image_url = $8", [
            dish.id,
            dish.categoryId,
            dish.name,
            dish.description,
            dish.price,
            dish.isAvailable,
            dish.stock,
            dish.imageUrl,
        ]);
    }
    async deleteDish(id) {
        await this.pool.query("DELETE FROM menu_items WHERE id = $1", [id]);
    }
    async getOrders() {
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
            const itemsRes = await this.pool.query("SELECT * FROM order_items WHERE order_id = ANY($1::int[])", [orderIds]);
            const itemsByOrderId = itemsRes.rows.reduce((acc, row) => {
                const orderId = row.order_id.toString();
                if (!acc[orderId])
                    acc[orderId] = [];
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
            }, {});
            orders.forEach((o) => {
                o.items = itemsByOrderId[o.id] || [];
            });
        }
        return orders;
    }
    async getOrderById(id) {
        const res = await this.pool.query("SELECT o.*, r.name as restaurant_name FROM orders o LEFT JOIN restaurants r ON o.restaurant_id = r.id WHERE o.id = $1", [id]);
        if (!res.rows[0])
            return null;
        const order = this.mapOrder(res.rows[0]);
        const itemsRes = await this.pool.query("SELECT * FROM order_items WHERE order_id = $1", [id]);
        order.items = itemsRes.rows.map((row) => ({
            id: row.id?.toString(),
            orderId: row.order_id.toString(),
            menuItemId: row.menu_item_id.toString(),
            itemNameSnapshot: row.item_name_snapshot,
            unitPriceSnapshot: parseFloat(row.unit_price_snapshot),
            quantity: row.quantity,
            lineTotal: parseFloat(row.line_total),
        }));
        return order;
    }
    async saveOrder(order) {
        // Sauvegarde de la commande principale
        await this.pool.query("INSERT INTO orders (id, customer_id, restaurant_id, delivery_address_id, subtotal, delivery_fee, service_fee, total_amount, status, serial_number) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) ON CONFLICT (id) DO UPDATE SET status = $9, serial_number = $10", [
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
        ]);
        // Sauvegarde des articles si présents
        if (order.items && order.items.length > 0) {
            // On nettoie les anciens items au cas où c'est un UPDATE
            await this.pool.query("DELETE FROM order_items WHERE order_id = $1", [
                order.id,
            ]);
            for (const item of order.items) {
                await this.pool.query("INSERT INTO order_items (order_id, menu_item_id, item_name_snapshot, unit_price_snapshot, quantity, line_total) VALUES ($1, $2, $3, $4, $5, $6)", [
                    order.id,
                    item.menuItemId,
                    item.itemNameSnapshot,
                    item.unitPriceSnapshot,
                    item.quantity,
                    item.lineTotal,
                ]);
            }
        }
    }
    async getUsers() {
        const res = await this.pool.query("SELECT * FROM users");
        return res.rows.map(this.mapUser);
    }
    async getUserById(id) {
        const res = await this.pool.query("SELECT * FROM users WHERE id = $1", [
            id,
        ]);
        return res.rows[0] ? this.mapUser(res.rows[0]) : null;
    }
    async getUserByEmail(email) {
        const res = await this.pool.query("SELECT * FROM users WHERE email = $1", [
            email,
        ]);
        return res.rows[0] ? this.mapUser(res.rows[0]) : null;
    }
    async getUserByEmailWithPassword(email) {
        const res = await this.pool.query("SELECT * FROM users WHERE email = $1 AND is_active = true", [email]);
        if (!res.rows[0])
            return null;
        return {
            ...this.mapUser(res.rows[0]),
            passwordHash: res.rows[0].password_hash,
        };
    }
    async saveUser(user) {
        await this.pool.query("INSERT INTO users (id, email, phone, role, is_active) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO UPDATE SET email = $2, phone = $3, role = $4, is_active = $5", [user.id, user.email, user.phone, user.role, user.isActive]);
    }
    async deleteUser(id) {
        await this.pool.query("DELETE FROM users WHERE id = $1", [id]);
    }
    async getRestaurants() {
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
    async getRestaurantsByUserId(userId) {
        const res = await this.pool.query(`
            SELECT r.*, u.email as owner_email, COALESCE(a.line1 || ', ' || a.city, a.line1) as address_string
            FROM restaurants r
            JOIN users u ON r.user_id = u.id
            LEFT JOIN addresses a ON r.address_id = a.id
            WHERE r.user_id = $1
        `, [userId]);
        return res.rows.map((row) => ({
            ...this.mapRestaurant(row),
            ownerEmail: row.owner_email,
            addressString: row.address_string,
        }));
    }
    async getCourierEarnings(userId) {
        const res = await this.pool.query(`
            SELECT COALESCE(SUM(o.delivery_fee), 0) as total_earnings
            FROM deliveries d
            JOIN orders o ON d.order_id = o.id
            JOIN couriers c ON d.courier_id = c.id
            WHERE c.user_id = $1 AND d.status = 'delivered'
        `, [userId]);
        return parseFloat(res.rows[0].total_earnings);
    }
    async saveRestaurant(restaurant) {
        await this.pool.query("INSERT INTO restaurants (id, name, description, cuisine_type, image_url, user_id) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO UPDATE SET name = $2, description = $3, cuisine_type = $4, image_url = $5, user_id = $6", [
            restaurant.id,
            restaurant.name,
            restaurant.description,
            restaurant.cuisineType,
            restaurant.imageUrl,
            restaurant.userId,
        ]);
    }
    async deleteRestaurant(id) {
        await this.pool.query("DELETE FROM restaurants WHERE id = $1", [id]);
    }
    async getReviewsByRestaurantId(restaurantId) {
        const res = await this.pool.query(`
            SELECT r.*, u.email 
            FROM reviews r
            JOIN orders o ON r.order_id = o.id
            JOIN users u ON o.customer_id = u.id
            WHERE r.restaurant_id = $1
            ORDER BY r.created_at DESC
        `, [restaurantId]);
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
    async getReviewByOrderId(orderId) {
        const res = await this.pool.query("SELECT * FROM reviews WHERE order_id = $1", [orderId]);
        if (!res.rows[0])
            return null;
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
    async saveReview(orderId, restaurantId, rating, comment) {
        const client = await this.pool.connect();
        try {
            await client.query("BEGIN");
            // 1. Insert review
            await client.query(`
                INSERT INTO reviews (order_id, restaurant_id, rating, comment)
                VALUES ($1, $2, $3, $4)
                ON CONFLICT (order_id) DO UPDATE SET rating = $3, comment = $4
            `, [orderId, restaurantId, rating, comment]);
            // 2. Recalculate restaurant rating
            const avgRes = await client.query("SELECT AVG(rating) as avg_rating FROM reviews WHERE restaurant_id = $1", [restaurantId]);
            const newAvg = avgRes.rows[0].avg_rating
                ? Number(avgRes.rows[0].avg_rating).toFixed(1)
                : "0.0";
            // 3. Update restaurant
            await client.query("UPDATE restaurants SET rating = $1 WHERE id = $2", [
                newAvg,
                restaurantId,
            ]);
            await client.query("COMMIT");
        }
        catch (e) {
            await client.query("ROLLBACK");
            throw e;
        }
        finally {
            client.release();
        }
    }
}
exports.PostgresRepository = PostgresRepository;
