const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const SEED_DATA = {
  products: [
    { id: 'tc-01', title: 'Studio Box Heavyweight Tee', category: 'Oversized', gsm: '280 GSM', price: 38, comparePrice: null, rating: 4.9, badge: 'Bestseller', stock: 42, sizes: ['S','M','L','XL','XXL'], description: 'Architectural drop-shoulder boxy silhouette crafted from 280 GSM combed organic cotton.', colors: [{ name: 'Optic White', hex: '#f4f4f2', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80' }, { name: 'Washed Onyx', hex: '#232323', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-02', title: 'Tokyo Brutalist Puff-Print Tee', category: 'Graphic', gsm: '260 GSM', price: 44, comparePrice: null, rating: 4.8, badge: 'New Drop', stock: 28, sizes: ['S','M','L','XL'], description: 'High-relief puff-ink architectural back graphic screen-printed on heavyweight jersey.', colors: [{ name: 'Charcoal Fade', hex: '#383838', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80' }, { name: 'Chalk White', hex: '#f1f0ec', img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-03', title: 'Monolith 480 GSM Box Hoodie', category: 'Hoodies', gsm: '480 GSM', price: 88, comparePrice: 110, rating: 5.0, badge: 'Sale', stock: 16, sizes: ['S','M','L','XL','XXL'], description: 'Double-lined hood and ultra-dense 480 GSM brushed loopback French terry.', colors: [{ name: 'Obsidian Black', hex: '#141414', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80' }, { name: 'Heather Ash', hex: '#9ea0a3', img: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-04', title: 'Everyday Supima Crew Tee', category: 'Essentials', gsm: '220 GSM', price: 32, comparePrice: null, rating: 4.7, badge: null, stock: 65, sizes: ['S','M','L','XL','XXL'], description: 'Tailored regular fit in extra-long-staple Supima cotton.', colors: [{ name: 'Pitch Black', hex: '#141414', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80' }, { name: 'Heather Grey', hex: '#a5a7aa', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-05', title: 'Sun-Faded Pigment Oversized Tee', category: 'Oversized', gsm: '300 GSM', price: 42, comparePrice: 52, rating: 4.9, badge: 'Sale', stock: 7, sizes: ['M','L','XL','XXL'], description: 'Heaviest 300 GSM French-terry-knit tee treated with mineral pigment dye.', colors: [{ name: 'Terracotta Dust', hex: '#b36a56', img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=80' }, { name: 'Slate Blue', hex: '#51667a', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-06', title: 'Architectural Zip-Up Studio Hoodie', category: 'Hoodies', gsm: '460 GSM', price: 94, comparePrice: null, rating: 4.9, badge: 'New Drop', stock: 19, sizes: ['S','M','L','XL'], description: 'Two-way YKK brushed silver zipper and dropped shoulders.', colors: [{ name: 'Washed Charcoal', hex: '#333333', img: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-07', title: 'Utility Ripstop Parachute Cargos', category: 'Bottoms', gsm: '320 GSM', price: 78, comparePrice: null, rating: 4.8, badge: 'Limited', stock: 9, sizes: ['S','M','L','XL'], description: 'Articulated knee pleats and bellows cargo pockets in water-repellent ripstop.', colors: [{ name: 'Tactical Black', hex: '#1c1c1c', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80' }] },
    { id: 'tc-08', title: 'Heavy Canvas Studio Tote & Cap Set', category: 'Accessories', gsm: '16 OZ', price: 45, comparePrice: 58, rating: 4.9, badge: 'Bundle', stock: 34, sizes: ['ONE SIZE'], description: '16oz unbleached duck-canvas carryall paired with a 6-panel brushed twill cap.', colors: [{ name: 'Natural / Onyx', hex: '#e7e2d5', img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80' }] }
  ],
  reviews: { 'tc-01': [{ id: 'rev-1', author: 'Marcus V.', rating: 5, text: 'The collar thickness is unmatched.', createdAt: '2026-11-12' }] },
  orders: [],
  subscribers: []
};

function readDB() {
  if (!fs.existsSync(DB_FILE)) { fs.mkdirSync(path.dirname(DB_FILE), { recursive: true }); fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DATA, null, 2)); }
  const d = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  if (!d.reviews) d.reviews = {}; if (!d.subscribers) d.subscribers = [];
  return d;
}
function writeDB(d) { fs.writeFileSync(DB_FILE, JSON.stringify(d, null, 2)); }
readDB();

function getAdminPass(db) { return db.adminPassword || process.env.ADMIN_KEY || null; }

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
}););
  next();
}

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

app.get('/api/products', (req, res) => { const db = readDB(); res.json({ products: db.products, reviews: db.reviews }); });
app.post('/api/products/:id/reviews', (req, res) => {
  const { author, rating, text } = req.body;
  if (!author || !text) return res.status(400).json({ error: 'Required' });
  const db = readDB();
  if (!db.reviews[req.params.id]) db.reviews[req.params.id] = [];
  db.reviews[req.params.id].unshift({ id: 'rev-' + Date.now(), author, rating: Number(rating)||5, text, createdAt: new Date().toISOString().split('T')[0] });
  writeDB(db); res.status(201).json({ reviews: db.reviews[req.params.id] });
});
app.post('/api/promo/validate', (req, res) => {
  const code = String(req.body.code || '').trim().toUpperCase();
  if (code === 'WELCOME15') return res.json({ valid: true, code: 'WELCOME15', type: 'percent', value: 15, message: 'WELCOME15 applied (15% off)' });
  if (code === 'SAVE10') return res.json({ valid: true, code: 'SAVE10', type: 'flat', value: 10, message: 'SAVE10 applied ($10 off)' });
  res.status(400).json({ valid: false, message: 'Invalid code' });
});
app.post('/api/newsletter', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const db = readDB();
  if (!db.subscribers.includes(email)) { db.subscribers.push(email); writeDB(db); }
  res.json({ message: 'Subscribed! Use code WELCOME15' });
});
app.post('/api/orders', (req, res) => {
  const { customer, email, address, city, zip, items, promoCode } = req.body;
  const db = readDB();
  let subtotal = 0; const verifiedItems = [];
  for (const it of items) {
    const prod = db.products.find(p => p.id === it.productId);
    if (!prod || prod.stock < it.qty) return res.status(400).json({ error: 'Stock unavailable' });
    prod.stock -= it.qty; subtotal += prod.price * it.qty;
    verifiedItems.push({ productId: prod.id, title: prod.title, price: prod.price, color: it.color, size: it.size, qty: it.qty });
  }
  const code = String(promoCode || '').toUpperCase();
  const discount = code === 'WELCOME15' ? subtotal * 0.15 : code === 'SAVE10' ? Math.min(subtotal, 10) : 0;
  const after = Math.max(0, subtotal - discount);
  const shipping = after === 0 || after >= 75 ? 0 : 6;
  const total = Number((after + shipping).toFixed(2));
  const order = { id: 'TC-' + Math.floor(100000 + Math.random() * 900000), date: new Date().toLocaleDateString('en-US'), customer, email, address: `${address}, ${city||''} ${zip||''}`.trim(), status: 'Confirmed', total, items: verifiedItems };
  db.orders.unshift(order); writeDB(db); res.status(201).json({ order });
});
app.get('/api/orders', (req, res) => { res.json({ orders: readDB().orders }); });
app.post('/api/admin/login', requireAdmin, (req, res) => res.json({ ok: true }));
app.get('/api/admin/dashboard', requireAdmin, (req, res) => {
  const db = readDB();
  const totalRevenue = Number(db.orders.reduce((s, o) => s + o.total, 0).toFixed(2));
  const lowStock = db.products.filter(p => p.stock <= 10).length;
  const byCat = { Oversized: 0, Graphic: 0, Hoodies: 0, Essentials: 0, Bottoms: 0, Accessories: 0 };
  db.orders.forEach(o => o.items.forEach(it => { const p = db.products.find(x => x.id === it.productId); if (p && byCat[p.category] !== undefined) byCat[p.category] += it.price * it.qty; }));
  res.json({ stats: { totalRevenue, totalOrders: db.orders.length, totalProducts: db.products.length, lowStock, subscribers: db.subscribers.length, byCat }, orders: db.orders, products: db.products });
});
app.post('/api/admin/products', requireAdmin, (req, res) => {
  const { title, category, gsm, price, stock, badge, colorName, img, description } = req.body;
  const db = readDB();
  const newProd = { id: 'tc-' + Date.now().toString().slice(-4), title, category: category||'Oversized', gsm: gsm||'280 GSM', price: Number(price), comparePrice: null, rating: 5.0, badge: badge||'New', stock: Number(stock)||25, sizes: ['S','M','L','XL','XXL'], description: description||'Heavyweight organic cotton.', colors: [{ name: colorName||'Black', hex: '#181818', img: img||'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80' }] };
  db.products.unshift(newProd); writeDB(db); res.status(201).json({ product: newProd });
});
app.patch('/api/admin/products/:id', requireAdmin, (req, res) => {
  const db = readDB(); const prod = db.products.find(p => p.id === req.params.id);
  if (prod && req.body.stock !== undefined) prod.stock = Math.max(0, Number(req.body.stock));
  writeDB(db); res.json({ product: prod });
});
app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const db = readDB(); db.products = db.products.filter(p => p.id !== req.params.id); writeDB(db); res.json({ ok: true });
});
app.patch('/api/admin/orders/:id', requireAdmin, (req, res) => {
  const db = readDB(); const o = db.orders.find(x => x.id === req.params.id);
  if (o) o.status = req.body.status;
  writeDB(db); res.json({ order: o });
});

if (!process.env.VERCEL) { app.listen(PORT, () => console.log('THREADCRAFT running on http://localhost:' + PORT)); }
module.exports = app;
