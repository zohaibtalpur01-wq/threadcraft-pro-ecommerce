const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(process.cwd(), 'public')));

const INITIAL_PRODUCTS = [
  { id: 'tc-01', name: 'Heavyweight Boxy Tee', category: 'Tops', price: 48, stock: 34, tag: 'Bestseller', colors: ['#111111', '#EAE6DF', '#4A5D4E'], sizes: ['S', 'M', 'L', 'XL'], description: '300 GSM combed organic cotton jersey with dropped shoulders and enzyme wash.' },
  { id: 'tc-02', name: 'Structured Wool Overshirt', category: 'Outerwear', price: 135, stock: 12, tag: 'New Drop', colors: ['#2C2A29', '#6B5B4B'], sizes: ['M', 'L', 'XL'], description: 'Italian recycled wool blend overshirt with horn buttons and utility chest pockets.' },
  { id: 'tc-03', name: 'Pleated Wide-Leg Trouser', category: 'Bottoms', price: 98, stock: 19, tag: 'Core', colors: ['#1A1A1A', '#C5B9A5'], sizes: ['30', '32', '34', '36'], description: 'Relaxed tailored drape in breathable Japanese twill with double front pleats.' },
  { id: 'tc-04', name: 'Merino Ribbed Beanie', category: 'Accessories', price: 34, stock: 5, tag: 'Low Stock', colors: ['#111111', '#8C3B2B', '#D6CFC2'], sizes: ['One Size'], description: '100% extra-fine Australian merino wool fisherman knit.' },
  { id: 'tc-05', name: 'Garment-Dyed Hoodie', category: 'Tops', price: 88, stock: 22, tag: 'Popular', colors: ['#2F3A32', '#181818', '#D8D2C7'], sizes: ['S', 'M', 'L', 'XL'], description: '460 GSM French terry fleece, pre-shrunk and pigment-dyed for vintage character.' },
  { id: 'tc-06', name: 'Raw Selvedge Denim Jacket', category: 'Outerwear', price: 165, stock: 4, tag: 'Limited', colors: ['#1C2536'], sizes: ['S', 'M', 'L'], description: '14oz Japanese red-line selvedge denim with matte copper hardware.' },
  { id: 'tc-07', name: 'Technical Cargo Pant', category: 'Bottoms', price: 112, stock: 15, tag: 'New Drop', colors: ['#3B4038', '#141414'], sizes: ['30', '32', '34'], description: 'Water-repellent cotton-nylon ripstop with articulated knees and gusseted pockets.' },
  { id: 'tc-08', name: 'Full-Grain Leather Tote', category: 'Accessories', price: 145, stock: 8, tag: 'Atelier', colors: ['#1E1A17', '#5E3A24'], sizes: ['One Size'], description: 'Vegetable-tanned full-grain leather everyday carry with internal laptop sleeve.' }
];

const DEFAULT_DB = () => ({
  adminPassword: null,
  products: JSON.parse(JSON.stringify(INITIAL_PRODUCTS)),
  orders: [],
  reviews: [
    { id: 'rev-1', productId: 'tc-01', author: 'Daniyal K.', rating: 5, comment: 'Thickest cotton tee I own. Holds collar shape after multiple washes.', date: '2026-11-18' },
    { id: 'rev-2', productId: 'tc-02', author: 'Sarah M.', rating: 5, comment: 'Layers effortlessly over hoodies. Tailoring feels luxury.', date: '2026-11-24' }
  ],
  subscribers: [],
  promos: [
    { code: 'WELCOME15', discountPercent: 15 },
    { code: 'SAVE20', discountFlat: 20 }
  ]
});

const isVercel = Boolean(process.env.VERCEL);
const DATA_DIR = isVercel ? '/tmp/threadcraft-data' : path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
let memoryDB = null;

function readDB() {
  if (memoryDB) return memoryDB;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(DB_FILE)) {
      const init = DEFAULT_DB();
      fs.writeFileSync(DB_FILE, JSON.stringify(init, null, 2));
      memoryDB = init;
      return memoryDB;
    }
    memoryDB = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    return memoryDB;
  } catch (e) {
    memoryDB = DEFAULT_DB();
    return memoryDB;
  }
}

function writeDB(db) {
  memoryDB = db;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch (e) {}
}

function getAdminPass(db) {
  return db.adminPassword || process.env.ADMIN_KEY || null;
}

function requireAdmin(req, res, next) {
  const db = readDB();
  const saved = getAdminPass(db);
  if (!saved || req.headers['x-admin-key'] !== saved) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }
  next();
}

app.get('/api/products', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

app.get('/api/reviews', (req, res) => {
  const db = readDB();
  res.json(db.reviews);
});

app.post('/api/reviews', (req, res) => {
  const { productId, author, rating, comment } = req.body;
  if (!productId || !author || !comment) return res.status(400).json({ error: 'All fields required' });
  const db = readDB();
  const review = { id: 'rev-' + Date.now(), productId, author: String(author).trim(), rating: Number(rating) || 5, comment: String(comment).trim(), date: new Date().toISOString().slice(0, 10) };
  db.reviews.unshift(review);
  writeDB(db);
  res.json(review);
});

app.post('/api/promo/validate', (req, res) => {
  const code = String(req.body.code || '').trim().toUpperCase();
  const db = readDB();
  const promo = db.promos.find(p => p.code === code);
  if (!promo) return res.status(404).json({ error: 'Invalid promo code' });
  res.json(promo);
});

app.post('/api/subscribe', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!email.includes('@')) return res.status(400).json({ error: 'Valid email required' });
  const db = readDB();
  if (!db.subscribers.includes(email)) {
    db.subscribers.push(email);
    writeDB(db);
  }
  res.json({ ok: true });
});

app.post('/api/orders', (req, res) => {
  const { customer, items, promoCode } = req.body;
  if (!customer || !customer.name || !customer.email || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: 'Customer details and items required' });
  }
  const db = readDB();
  let subtotal = 0;
  for (const item of items) {
    const prod = db.products.find(p => p.id === item.id);
    if (!prod || prod.stock < item.qty) return res.status(400).json({ error: 'Insufficient stock for ' + (item.name || item.id) });
    subtotal += prod.price * item.qty;
  }
  for (const item of items) {
    const prod = db.products.find(p => p.id === item.id);
    prod.stock -= item.qty;
  }
  let discount = 0;
  if (promoCode) {
    const promo = db.promos.find(p => p.code === String(promoCode).toUpperCase());
    if (promo) discount = promo.discountPercent ? Math.round(subtotal * (promo.discountPercent / 100)) : (promo.discountFlat || 0);
  }
  const shipping = (subtotal - discount) >= 150 ? 0 : 12;
  const total = Math.max(0, subtotal - discount + shipping);
  const order = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    customer,
    items,
    subtotal,
    discount,
    shipping,
    total,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };
  db.orders.unshift(order);
  writeDB(db);
  res.json(order);
});

app.get('/api/orders/track', (req, res) => {
  const { id, email } = req.query;
  const db = readDB();
  const order = db.orders.find(o => o.id.toUpperCase() === String(id || '').trim().toUpperCase() && o.customer.email.toLowerCase() === String(email || '').trim().toLowerCase());
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.get('/api/admin/status', (req, res) => {
  const db = readDB();
  res.json({ isSetup: Boolean(getAdminPass(db)) });
});

app.post('/api/admin/setup', (req, res) => {
  const db = readDB();
  if (getAdminPass(db)) return res.status(400).json({ error: 'Admin password already configured' });
  const pass = String(req.body.password || '').trim();
  if (pass.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
  db.adminPassword = pass;
  writeDB(db);
  res.json({ ok: true });
});

app.post('/api/admin/change-password', requireAdmin, (req, res) => {
  const newPass = String(req.body.newPassword || '').trim();
  if (newPass.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' });
  const db = readDB();
  db.adminPassword = newPass;
  writeDB(db);
  res.json({ ok: true });
});

app.post('/api/admin/login', requireAdmin, (req, res) => {
  res.json({ ok: true });
});

app.get('/api/admin/dashboard', requireAdmin, (req, res) => {
  const db = readDB();
  const totalRevenue = db.orders.reduce((s, o) => s + o.total, 0);
  const lowStockCount = db.products.filter(p => p.stock <= 6).length;
  res.json({
    metrics: {
      totalRevenue,
      totalOrders: db.orders.length,
      lowStockCount,
      subscribersCount: db.subscribers.length
    },
    products: db.products,
    orders: db.orders
  });
});

app.post('/api/admin/products', requireAdmin, (req, res) => {
  const { name, category, price, stock, tag, description } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price required' });
  const db = readDB();
  const prod = {
    id: 'tc-' + Date.now(),
    name: String(name).trim(),
    category: category || 'Tops',
    price: Number(price),
    stock: Number(stock) || 10,
    tag: tag || 'New',
    colors: ['#111111', '#EAE6DF'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: description || 'Premium crafted piece from THREADCRAFT studio.'
  };
  db.products.unshift(prod);
  writeDB(db);
  res.json(prod);
});

app.patch('/api/admin/products/:id/stock', requireAdmin, (req, res) => {
  const db = readDB();
  const prod = db.products.find(p => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: 'Product not found' });
  prod.stock = Math.max(0, Number(req.body.stock));
  writeDB(db);
  res.json(prod);
});

app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const db = readDB();
  db.products = db.products.filter(p => p.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  order.status = req.body.status || order.status;
  writeDB(db);
  res.json(order);
});

app.get('/api/admin/orders/export.csv', requireAdmin, (req, res) => {
  const db = readDB();
  const rows = [['Order ID', 'Customer', 'Email', 'Total', 'Status', 'Date']];
  for (const o of db.orders) {
    rows.push([o.id, o.customer.name, o.customer.email, o.total, o.status, o.createdAt]);
  }
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="threadcraft-orders.csv"');
  res.send(csv);
});

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'API route not found' });
  res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log('THREADCRAFT running on http://localhost:' + PORT));
}

module.exports = app;