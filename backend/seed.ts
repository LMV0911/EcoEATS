import { Pool } from "pg";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import { SEED_USERS, SEED_RESTAURANTS, SEED_DISHES, SEED_ORDERS, SEED_REVIEWS } from "./src/core/infrastructure/shared/SeedData";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgres://ecoeats:ecoeats_password@localhost:5432/ecoeats_db",
});

async function seed() {
  console.log("🌱 Initiation de la séquence de peuplement SQL...");

  try {
    const saltRounds = 10;
    const DEFAULT_HASH = await bcrypt.hash("password123", saltRounds);

    await pool.query(`
            DROP TABLE IF EXISTS 
            deliveries, payments, order_items, orders, promotions, 
            menu_items, menu_categories, menus, restaurant_hours, 
            restaurants, couriers, customers, addresses, users 
            CASCADE
        `);

    const sqlPath = path.join(__dirname, "init.sql");
    const sql = fs.readFileSync(sqlPath, "utf8");
    await pool.query(sql);

    console.log("👤 Insertion des utilisateurs...");
    for (const u of SEED_USERS) {
      await pool.query(
        "INSERT INTO users (id, email, phone, password_hash, role, is_active) VALUES ($1, $2, $3, $4, $5, $6)",
        [u.id, u.email, u.phone, DEFAULT_HASH, u.role, u.isActive]
      );
    }

    console.log("📍 Insertion des adresses par défaut...");
    await pool.query(`
        INSERT INTO addresses (id, label, line1, city, postal_code, latitude, longitude) VALUES
        (1, 'Domicile', '12 Avenue des Champs-Élysées', 'Paris', '75008', 48.8698, 2.3075),
        (2, 'Bureau', '45 Rue de la République', 'Lyon', '69002', 45.7621, 4.8351),
        (3, 'Restaurant', '8 Rue du Faubourg Montmartre', 'Paris', '75009', 48.8719, 2.3423),
        (4, 'Restaurant', '15 Quai Romain Rolland', 'Lyon', '69005', 45.7635, 4.8279)
    `);

    console.log("🍽️ Insertion des restaurants...");
    for (const r of SEED_RESTAURANTS) {
      await pool.query(
        "INSERT INTO restaurants (id, user_id, name, address_id, cuisine_type, status, image_url, rating, preparation_time_avg_min) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)",
        [r.id, r.userId, r.name, r.id === '1' || r.id === '2' ? 3 : 4, r.cuisineType, r.status, r.imageUrl, r.rating, r.preparationTimeAvgMin]
      );
    }

    console.log("📖 Insertion des menus et catégories...");
    for (const r of SEED_RESTAURANTS) {
      await pool.query("INSERT INTO menus (id, restaurant_id, name) VALUES ($1, $2, $3)", [r.id, r.id, `Menu ${r.name}`]);
    }
    
    // Simplification pour la seed SQL automatique
    await pool.query(`
        INSERT INTO menu_categories (id, menu_id, name, sort_order) VALUES
        (1, 1, 'Signatures', 1), (2, 1, 'Accompagnements', 2), (3, 2, 'Pizzas', 1), (4, 3, 'Plateaux', 1), (5, 4, 'Bowls', 1)
    `);

    console.log("🍱 Insertion des plats...");
    for (const d of SEED_DISHES) {
      await pool.query(
        "INSERT INTO menu_items (id, category_id, name, description, price, stock, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        [d.id, d.categoryId, d.name, d.description, d.price, d.stock, d.imageUrl]
      );
    }

    console.log("✅ Seed SQL terminée !");
  } catch (err) {
    console.error("❌ Erreur Seed SQL :", err);
  } finally {
    await pool.end();
  }
}

seed();
