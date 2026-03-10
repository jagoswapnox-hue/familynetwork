import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("family_network.db");

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user', -- 'user', 'seller', 'admin'
    phone TEXT,
    address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    seller_id INTEGER,
    category_id INTEGER,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    discount_price REAL,
    stock INTEGER DEFAULT 0,
    image TEXT,
    images TEXT, -- JSON array
    is_featured BOOLEAN DEFAULT 0,
    is_approved BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    total_amount REAL NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
    payment_method TEXT, -- 'bkash', 'nagad', 'rocket', 'cod'
    payment_status TEXT DEFAULT 'unpaid',
    shipping_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    product_id INTEGER,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER,
    rating INTEGER CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS coupons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    discount_type TEXT NOT NULL, -- 'percentage', 'fixed'
    discount_value REAL NOT NULL,
    min_purchase REAL DEFAULT 0,
    expiry_date DATETIME,
    is_active BOOLEAN DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS banners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    image TEXT NOT NULL,
    link TEXT,
    position TEXT, -- 'hero', 'mid', 'bottom'
    is_active BOOLEAN DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS withdraw_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    seller_id INTEGER,
    amount REAL NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
    payment_method TEXT,
    account_details TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id)
  );
`);

// Seed Data if empty
const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as any;
if (categoryCount.count === 0) {
  const categories = [
    { name: 'Organic Spices', slug: 'organic-spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400' },
    { name: 'Handmade Jewelry', slug: 'handmade-jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400' },
    { name: 'Combo Packs', slug: 'combo-packs', image: 'https://images.unsplash.com/photo-1544206752-e94ee19a4972?auto=format&fit=crop&q=80&w=400' },
    { name: 'Rural Crafts', slug: 'rural-crafts', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=400' },
    { name: 'Natural Honey', slug: 'natural-honey', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400' },
    { name: 'Traditional Wear', slug: 'traditional-wear', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400' },
  ];
  const insertCategory = db.prepare("INSERT INTO categories (name, slug, image) VALUES (?, ?, ?)");
  categories.forEach(cat => insertCategory.run(cat.name, cat.slug, cat.image));

  const products = [
    { name: 'Pure Turmeric Powder', slug: 'pure-turmeric-powder', category_id: 1, price: 250, discount_price: 220, stock: 100, image: 'https://images.unsplash.com/photo-1615485245453-9f23d580a5a8?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Handcrafted Silver Necklace', slug: 'handcrafted-silver-necklace', category_id: 2, price: 1500, discount_price: 1350, stock: 15, image: 'https://images.unsplash.com/photo-1535633302704-b02f4fad253d?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Family Spice Combo Pack', slug: 'family-spice-combo-pack', category_id: 3, price: 850, discount_price: 750, stock: 50, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Wild Forest Honey', slug: 'wild-forest-honey', category_id: 5, price: 650, discount_price: 600, stock: 30, image: 'https://images.unsplash.com/photo-1558583055-d7ac00b1adca?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Nakshi Kantha Handbag', slug: 'nakshi-kantha-handbag', category_id: 4, price: 1200, discount_price: 1100, stock: 20, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Organic Chili Powder', slug: 'organic-chili-powder', category_id: 1, price: 280, discount_price: 250, stock: 80, image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Handmade Clay Pottery Set', slug: 'handmade-clay-pottery-set', category_id: 4, price: 2500, discount_price: 2200, stock: 10, image: 'https://images.unsplash.com/photo-1520408222757-6f9f95d87d5d?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 },
    { name: 'Traditional Jamdani Saree', slug: 'traditional-jamdani-saree', category_id: 6, price: 8500, discount_price: 7800, stock: 5, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', is_featured: 1, is_approved: 1 }
  ];
  const insertProduct = db.prepare(`
    INSERT INTO products 
    (name, slug, category_id, price, discount_price, stock, image, is_featured, is_approved) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  products.forEach(p => insertProduct.run(p.name, p.slug, p.category_id, p.price, p.discount_price, p.stock, p.image, p.is_featured, p.is_approved));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // API Routes
  app.post("/api/auth/register", async (req, res) => {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
      const stmt = db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
      const result = stmt.run(name, email, hashedPassword, role || 'user');
      res.json({ id: result.lastInsertRowid });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET || "secret");
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.get("/api/products", (req, res) => {
    const products = db.prepare(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.is_approved = 1
    `).all();
    res.json(products);
  });

  app.get("/api/products/:slug", (req, res) => {
    const product = db.prepare("SELECT * FROM products WHERE slug = ?").get(req.params.slug);
    if (product) res.json(product);
    else res.status(404).json({ error: "Product not found" });
  });

  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  // Admin Routes
  app.get("/api/admin/stats", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    const stats = {
      totalUsers: db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'user'").get(),
      totalSellers: db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'seller'").get(),
      totalProducts: db.prepare("SELECT COUNT(*) as count FROM products").get(),
      totalRevenue: db.prepare("SELECT SUM(total_amount) as sum FROM orders WHERE payment_status = 'paid'").get(),
    };
    res.json(stats);
  });

  app.get("/api/admin/users", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    const users = db.prepare("SELECT id, name, email, role, created_at FROM users").all();
    res.json(users);
  });

  app.get("/api/admin/products", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    const products = db.prepare(`
      SELECT p.*, u.name as seller_name, c.name as category_name 
      FROM products p 
      LEFT JOIN users u ON p.seller_id = u.id 
      LEFT JOIN categories c ON p.category_id = c.id
    `).all();
    res.json(products);
  });

  app.post("/api/admin/products/:id/approve", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    db.prepare("UPDATE products SET is_approved = 1 WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Seller Routes
  app.get("/api/seller/products", authenticate, (req: any, res) => {
    if (req.user.role !== 'seller') return res.status(403).json({ error: "Forbidden" });
    const products = db.prepare("SELECT * FROM products WHERE seller_id = ?").all(req.user.id);
    res.json(products);
  });

  app.post("/api/seller/products", authenticate, (req: any, res) => {
    if (req.user.role !== 'seller') return res.status(403).json({ error: "Forbidden" });
    const { name, slug, category_id, description, price, discount_price, stock, image } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO products (seller_id, category_id, name, slug, description, price, discount_price, stock, image, is_approved) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
      `);
      const result = stmt.run(req.user.id, category_id, name, slug, description, price, discount_price, stock, image);
      res.json({ id: result.lastInsertRowid });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get("/api/seller/orders", authenticate, (req: any, res) => {
    if (req.user.role !== 'seller') return res.status(403).json({ error: "Forbidden" });
    const orders = db.prepare(`
      SELECT o.*, oi.quantity, oi.price as item_price, p.name as product_name, u.name as customer_name
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      JOIN users u ON o.user_id = u.id
      WHERE p.seller_id = ?
    `).all(req.user.id);
    res.json(orders);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
