const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(process.cwd(), 'public')));

const INITIAL_PRODUCTS = [
  { id: 'tc-01', name: 'Heavyweight Boxy Tee', category: 'Tops', price: 48, stock: 34, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80', colors: ['#111111', '#EAE6DF', '#4A5D4E'], sizes: ['S', 'M', 'L', 'XL'], description: '300 GSM combed organic cotton jersey with dropped shoulders and enzyme wash.' },
  { id: 'tc-02', name: 'Structured Wool Overshirt', category: 'Outerwear', price: 135, stock: 12, tag: 'New Drop', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80', colors: ['#2C2A29', '#6B5B4B'], sizes: ['M', 'L', 'XL'], description: 'Italian recycled wool blend overshirt with horn buttons and utility chest pockets.' },
  { id: 'tc-03', name: 'Pleated Wide-Leg Trouser', category: 'Bottoms', price: 98, stock: 19, tag: 'Core', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80', colors: ['#1A1A1A', '#C5B9A5'], sizes: ['30', '32', '34', '36'], description: 'Relaxed tailored drape in breathable Japanese twill with double front pleats.' },
  { id: 'tc-04', name: 'Merino Ribbed Beanie', category: 'Accessories', price: 34, stock: 5, tag: 'Low Stock', image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80', colors: ['#111111', '#8C3B2B', '#D6CFC2'], sizes: ['One Size'], description: '100% extra-fine Australian merino wool fisherman knit.' },
  { id: 'tc-05', name: 'Garment-Dyed Hoodie', category: 'Tops', price: 88, stock: 22, tag: 'Popular', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80', colors: ['#2F3A32', '#181818', '#D8D2C7'], sizes: ['S', 'M', 'L', 'XL'], description: '460 GSM French terry fleece, pre-shrunk and pigment-dyed for vintage character.' },
  { id: 'tc-06', name: 'Raw Selvedge Denim Jacket', category: 'Outerwear', price: 165, stock: 4, tag: 'Limited', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80', colors: ['#1C2536'], sizes: ['S', 'M', 'L'], description: '14oz Japanese red-line selvedge denim with matte copper hardware.' },
  { id: 'tc-07', name: 'Technical Cargo Pant', category: 'Bottoms', price: 112, stock: 15, tag: 'New Drop', image: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80', colors: ['#3B4038', '#141414'], sizes: ['30', '32', '34'], description: 'Water-repellent cotton-nylon ripstop with articulated knees and gusseted pockets.' },
  { id: 'tc-08', name: 'Full-Grain Leather Tote', category: 'Accessories', price: 145, stock: 8, tag: 'Atelier', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80', colors: ['#1E1A17', '#5E3A24'], sizes: ['One Size'], description: 'Vegetable-tanned full-grain leather everyday carry with internal laptop sleeve.' },
  { id: 'tc-09', name: 'Supima Mock-Neck Longsleeve', category: 'Tops', price: 56, stock: 28, tag: 'Essential', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80', colors: ['#181818', '#F2EFE9', '#5A626A'], sizes: ['S', 'M', 'L', 'XL'], description: '260 GSM extra-long staple Supima cotton with structured rib mock collar.' },
  { id: 'tc-10', name: 'Cropped Trench Mac Coat', category: 'Outerwear', price: 195, stock: 7, tag: 'Signature', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80', colors: ['#B9AA92', '#1A1A1A'], sizes: ['M', 'L', 'XL'], description: 'Water-resistant double-faced cotton gabardine with concealed storm placket.' },
  { id: 'tc-11', name: 'Relaxed Tapered Chino', category: 'Bottoms', price: 84, stock: 25, tag: 'Core', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80', colors: ['#C8B99E', '#252B31', '#141414'], sizes: ['30', '32', '34', '36'], description: 'Brushed organic cotton twill chino with clean blind-stitched hem.' },
  { id: 'tc-12', name: 'Waffle-Knit Crew Sweater', category: 'Tops', price: 94, stock: 14, tag: 'Studio', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80', colors: ['#3D352E', '#D5CEC2', '#1D2722'], sizes: ['S', 'M', 'L', 'XL'], description: 'Mid-weight thermal waffle weave cotton-merino blend knitwear.' },
  { id: 'tc-13', name: 'Quilted Liner Vest', category: 'Outerwear', price: 108, stock: 11, tag: 'Layering', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80', colors: ['#2D332B', '#141414'], sizes: ['S', 'M', 'L', 'XL'], description: 'Onion-quilted matte nylon shell insulated with recycled down-alternative fill.' },
  { id: 'tc-14', name: 'Minimalist Court Sneaker', category: 'Footwear', price: 158, stock: 9, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80', colors: ['#F4F2ED', '#161616'], sizes: ['40', '41', '42', '43', '44'], description: 'Handcrafted Nappa leather upper on stitched Italian rubber cupsole.' },
  { id: 'tc-15', name: 'Suede Chelsea Boot', category: 'Footwear', price: 185, stock: 6, tag: 'Atelier', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80', colors: ['#4E3629', '#181818'], sizes: ['40', '41', '42', '43', '44'], description: 'Water-repellent Italian calfskin suede with Goodyear-welted crepe sole.' },
  { id: 'tc-16', name: 'Brushed Sterling Chain Cuff', category: 'Accessories', price: 68, stock: 16, tag: 'New', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80', colors: ['#8E9296', '#2A2A2A'], sizes: ['One Size'], description: 'Solid 316L brushed stainless steel architectural cuff with concealed clasp.' },
  { id: 'tc-17', name: 'Japanese Linen Camp Shirt', category: 'Tops', price: 76, stock: 20, tag: 'Resort', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80', colors: ['#EAE4D7', '#36454F', '#181818'], sizes: ['S', 'M', 'L', 'XL'], description: 'Breathable slub linen-cotton weave with relaxed resort collar.' },
  { id: 'tc-18', name: 'Ballistic Nylon Crossbody', category: 'Accessories', price: 72, stock: 18, tag: 'Utility', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80', colors: ['#141414', '#4A5147'], sizes: ['One Size'], description: '1680D weatherproof Cordura sling bag with magnetic Fidlock buckle.' }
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
  const { name, category, price, stock, tag, description, image } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price required' });
  const db = readDB();
  const prod = {
    id: 'tc-' + Date.now(),
    name: String(name).trim(),
    category: category || 'Tops',
    price: Number(price),
    stock: Number(stock) || 10,
    tag: tag || 'New', image: image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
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