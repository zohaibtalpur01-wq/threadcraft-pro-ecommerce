const fs = require('fs');
const path = require('path');

fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });

const packageJson = {
  name: "threadcraft-pro-fullstack",
  version: "2.0.0",
  main: "server.js",
  scripts: { start: "node server.js" },
  dependencies: { express: "^4.21.2", cors: "^2.8.5" }
};
fs.writeFileSync(path.join(__dirname, 'package.json'), JSON.stringify(packageJson, null, 2), 'utf8');

const serverCode = `const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';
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

function requireAdmin(req, res, next) {
  if (req.headers['x-admin-key'] !== ADMIN_KEY) return res.status(401).json({ error: 'Invalid admin password' });
  next();
}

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
  const order = { id: 'TC-' + Math.floor(100000 + Math.random() * 900000), date: new Date().toLocaleDateString('en-US'), customer, email, address: \`\${address}, \${city||''} \${zip||''}\`.trim(), status: 'Confirmed', total, items: verifiedItems };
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

app.listen(PORT, () => console.log('THREADCRAFT PRO SERVER LIVE -> http://localhost:' + PORT));
`;
fs.writeFileSync(path.join(__dirname, 'server.js'), serverCode, 'utf8');

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>THREADCRAFT — Architectural Heavyweight Apparel</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root { --bg:#fff; --surface:#f7f7f6; --text:#111; --muted:#666; --border:#e5e5e3; --sale:#c92a2a; --success:#1b7f46; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:'Inter',sans-serif; background:var(--bg); color:var(--text); line-height:1.5; }
    button, input, select, textarea { font-family:inherit; } button { cursor:pointer; }
    .top { background:#111; color:#fff; font-size:12px; text-align:center; padding:9px; }
    .top a { color:#f5d90a; margin-left:12px; font-weight:700; }
    header { position:sticky; top:0; background:rgba(255,255,255,0.95); backdrop-filter:blur(10px); border-bottom:1px solid var(--border); z-index:30; }
    .nav { max-width:1320px; margin:0 auto; padding:0 24px; height:68px; display:flex; align-items:center; justify-content:space-between; gap:12px; }
    .brand { font-weight:900; font-size:20px; letter-spacing:0.08em; }
    .pill { background:var(--surface); border:1px solid var(--border); padding:7px 14px; border-radius:999px; font-size:13px; font-weight:600; }
    .pill.active { background:#111; color:#fff; border-color:#111; }
    .btn { background:#111; color:#fff; border:none; padding:10px 18px; border-radius:8px; font-size:13px; font-weight:600; }
    .btn-out { background:#fff; color:#111; border:1px solid var(--border); padding:9px 16px; border-radius:8px; font-size:13px; font-weight:600; text-decoration:none; }
    .wrap { max-width:1320px; margin:28px auto 70px; padding:0 24px; }
    .hero { background:var(--surface); border:1px solid var(--border); border-radius:20px; display:grid; grid-template-columns:1.1fr 0.9fr; overflow:hidden; margin-bottom:28px; }
    .hero-copy { padding:48px; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; }
    .hero h1 { font-size:44px; font-weight:900; line-height:1.06; margin:10px 0 14px; }
    .hero img { width:100%; height:100%; object-fit:cover; max-height:420px; }
    .toolbar { display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:22px; padding-bottom:14px; border-bottom:1px solid var(--border); }
    .grid { display:grid; grid-template-columns:repeat(4,1fr); gap:22px; }
    .card { border:1px solid var(--border); border-radius:14px; overflow:hidden; display:flex; flex-direction:column; }
    .card-img { position:relative; aspect-ratio:4/5; background:var(--surface); cursor:pointer; }
    .card-img img { width:100%; height:100%; object-fit:cover; }
    .tag { position:absolute; top:10px; left:10px; background:#111; color:#fff; font-size:11px; font-weight:700; padding:4px 8px; border-radius:6px; }
    .wish { position:absolute; top:10px; right:10px; width:32px; height:32px; border-radius:50%; background:#fff; border:1px solid var(--border); }
    .card-body { padding:15px; display:flex; flex-direction:column; gap:8px; flex:1; }
    .swatches { display:flex; gap:6px; align-items:center; }
    .swatch { width:16px; height:16px; border-radius:50%; border:1px solid #999; }
    .swatch.active { outline:2px solid #111; outline-offset:2px; }
    .backdrop { position:fixed; inset:0; background:rgba(0,0,0,0.45); display:none; z-index:50; }
    .backdrop.open { display:block; }
    .drawer { position:fixed; top:0; right:0; width:400px; max-width:100%; height:100vh; background:#fff; z-index:60; transform:translateX(100%); transition:0.25s; display:flex; flex-direction:column; padding:20px; }
    .drawer.open { transform:translateX(0); }
    .modal { position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:92%; max-width:740px; max-height:90vh; overflow-y:auto; background:#fff; border-radius:16px; padding:24px; z-index:70; display:none; }
    .modal.open { display:block; }
    input, select, textarea { padding:9px 12px; border:1px solid var(--border); border-radius:8px; font-size:13px; }
    @media(max-width:900px){ .grid{grid-template-columns:repeat(2,1fr);} .hero{grid-template-columns:1fr;} }
  </style>
</head>
<body>
  <div class="top">FREE SHIPPING OVER $75 • CODE <strong>WELCOME15</strong> FOR 15% OFF <a href="/admin.html">Executive Admin →</a></div>
  <header>
    <div class="nav">
      <div class="brand">THREADCRAFT</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <input id="search" placeholder="Search hoodies, tees..." oninput="render()">
        <button class="pill" onclick="openModal('sizeModal')">Size Guide</button>
        <button class="pill" onclick="openOrders()">Track</button>
        <button class="pill" onclick="openWish()">♡ <span id="wCount">0</span></button>
        <button class="pill" onclick="openCart()">Bag (<span id="bCount">0</span>)</button>
      </div>
    </div>
  </header>
  <div class="wrap">
    <div class="hero">
      <div class="hero-copy">
        <span style="font-size:12px;font-weight:700;color:var(--muted);">WINTER STUDIO CAPSULE</span>
        <h1>Heavyweight Fleece,<br>Tees & Utility Wear.</h1>
        <p style="color:var(--muted);margin-bottom:22px;">480 GSM brushed hoodies, 280 GSM boxy organic tees, and ripstop cargos.</p>
        <div style="display:flex;gap:10px;"><a href="/admin.html" class="btn-out">Open Executive Dashboard</a></div>
      </div>
      <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=80" alt="Hoodie">
    </div>
    <div class="toolbar">
      <div id="cats" style="display:flex;gap:6px;flex-wrap:wrap;"></div>
      <select id="sort" onchange="render()"><option value="feat">Featured</option><option value="asc">Price: Low to High</option><option value="desc">Price: High to Low</option></select>
    </div>
    <div class="grid" id="grid"></div>
  </div>

  <div class="backdrop" id="bg" onclick="closeAll()"></div>
  <div class="drawer" id="cartDrawer">
    <div style="display:flex;justify-content:space-between;margin-bottom:12px;"><h3>Your Bag</h3><button class="pill" onclick="closeAll()">✕</button></div>
    <div id="shipBar" style="font-size:12px;background:var(--surface);padding:10px;border-radius:8px;margin-bottom:12px;"></div>
    <div id="cartList" style="flex:1;overflow-y:auto;"></div>
    <div style="border-top:1px solid var(--border);padding-top:12px;">
      <div style="display:flex;gap:6px;margin-bottom:8px;"><input id="promo" placeholder="WELCOME15 or SAVE10" style="flex:1;"><button class="pill" onclick="applyPromo()">Apply</button></div>
      <div id="promoMsg" style="font-size:12px;margin-bottom:6px;font-weight:600;"></div>
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:16px;margin-bottom:10px;"><span>Total</span><span id="tot">$0.00</span></div>
      <button class="btn" style="width:100%;" onclick="openCheckout()">Checkout</button>
    </div>
  </div>

  <div class="drawer" id="wishDrawer">
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><h3>Saved Wishlist</h3><button class="pill" onclick="closeAll()">✕</button></div>
    <div id="wishList"></div>
  </div>

  <div class="modal" id="prodModal"><div id="prodBody"></div></div>
  <div class="modal" id="chkModal">
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><h3>Complete Order</h3><button class="pill" onclick="closeAll()">✕</button></div>
    <form onsubmit="placeOrder(event)" style="display:grid;gap:10px;">
      <input id="cName" placeholder="Full Name" required>
      <input id="cEmail" type="email" placeholder="Email" required>
      <input id="cAddr" placeholder="Shipping Address" required>
      <input id="cCity" placeholder="City" required>
      <button type="submit" class="btn">Confirm Order</button>
    </form>
  </div>
  <div class="modal" id="sizeModal">
    <div style="display:flex;justify-content:space-between;margin-bottom:12px;"><h3>Size Guide (Inches)</h3><button class="pill" onclick="closeAll()">✕</button></div>
    <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center;">
      <tr><th style="border:1px solid #ddd;padding:8px;">Size</th><th style="border:1px solid #ddd;padding:8px;">Chest</th><th style="border:1px solid #ddd;padding:8px;">Length</th></tr>
      <tr><td style="border:1px solid #ddd;padding:8px;">S</td><td style="border:1px solid #ddd;padding:8px;">22"</td><td style="border:1px solid #ddd;padding:8px;">27.5"</td></tr>
      <tr><td style="border:1px solid #ddd;padding:8px;">M</td><td style="border:1px solid #ddd;padding:8px;">23"</td><td style="border:1px solid #ddd;padding:8px;">28.5"</td></tr>
      <tr><td style="border:1px solid #ddd;padding:8px;">L</td><td style="border:1px solid #ddd;padding:8px;">24"</td><td style="border:1px solid #ddd;padding:8px;">29.5"</td></tr>
      <tr><td style="border:1px solid #ddd;padding:8px;">XL</td><td style="border:1px solid #ddd;padding:8px;">25.5"</td><td style="border:1px solid #ddd;padding:8px;">30.5"</td></tr>
    </table>
  </div>
  <div class="modal" id="ordModal">
    <div style="display:flex;justify-content:space-between;margin-bottom:12px;"><h3>Live Database Orders</h3><button class="pill" onclick="closeAll()">✕</button></div>
    <div id="ordList"></div>
  </div>

  <script>
    let PRODUCTS=[], REVIEWS={}, cat='All', sw={}, cart=[], wish=[], promo=null;
    async function init(){ const r=await fetch('/api/products'), d=await r.json(); PRODUCTS=d.products; REVIEWS=d.reviews||{}; renderCats(); render(); }
    function renderCats(){ const cs=['All','Oversized','Hoodies','Graphic','Essentials','Bottoms','Accessories']; document.getElementById('cats').innerHTML=cs.map(c=>\`<button class="pill \${c===cat?'active':''}" onclick="cat='\${c}';renderCats();render()">\${c}</button>\`).join(''); }
    function render(){
      const q=document.getElementById('search').value.toLowerCase(), s=document.getElementById('sort').value;
      let list=PRODUCTS.filter(p=>(cat==='All'||p.category===cat)&&(!q||p.title.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
      if(s==='asc')list.sort((a,b)=>a.price-b.price); if(s==='desc')list.sort((a,b)=>b.price-a.price);
      document.getElementById('grid').innerHTML=list.map(p=>{
        const i=sw[p.id]||0, c=p.colors[i]||p.colors[0], w=wish.includes(p.id);
        return \`<div class="card"><div class="card-img" onclick="openProd('\${p.id}')"><img src="\${c.img}">\${p.badge?\`<span class="tag">\${p.badge}</span>\`:''}<button class="wish" onclick="event.stopPropagation();toggleWish('\${p.id}')">\${w?'♥':'♡'}</button></div><div class="card-body"><div style="font-size:12px;color:var(--muted);">\${p.category} • \${p.gsm} • \${p.stock} left</div><strong style="cursor:pointer;" onclick="openProd('\${p.id}')">\${p.title}</strong><div class="swatches">\${p.colors.map((col,idx)=>\`<button class="swatch \${idx===i?'active':''}" style="background:\${col.hex}" onclick="sw['\${p.id}']=\${idx};render()"></button>\`).join('')}</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;"><strong>$\${p.price}</strong><button class="btn" \${p.stock<=0?'disabled':''} onclick="addBag('\${p.id}')">\${p.stock<=0?'Sold Out':'+ Add'}</button></div></div></div>\`;
      }).join('');
    }
    function toggleWish(id){ const i=wish.indexOf(id); if(i>-1)wish.splice(i,1); else wish.push(id); document.getElementById('wCount').textContent=wish.length; render(); }
    function openWish(){ document.getElementById('wishList').innerHTML=wish.map(id=>{ const p=PRODUCTS.find(x=>x.id===id); return p?\`<div style="padding:10px 0;border-bottom:1px solid #eee;display:flex;justify-content:space-between;"><span>\${p.title} ($\${p.price})</span><button class="pill" onclick="addBag('\${p.id}')">+ Bag</button></div>\`:''; }).join('')||'<p>No saved items.</p>'; openDrawer('wishDrawer'); }
    function addBag(id, size='L'){ const p=PRODUCTS.find(x=>x.id===id), c=p.colors[sw[id]||0], ex=cart.find(x=>x.productId===id&&x.size===size); if(ex)ex.qty++; else cart.push({productId:id,title:p.title,price:p.price,color:c.name,size,qty:1}); renderCart(); openDrawer('cartDrawer'); }
    function renderCart(){
      document.getElementById('bCount').textContent=cart.reduce((s,i)=>s+i.qty,0);
      document.getElementById('cartList').innerHTML=cart.map((i,idx)=>\`<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee;"><div><strong>\${i.title}</strong><div style="font-size:12px;color:#666;">\${i.color} • \${i.size} × \${i.qty}</div></div><div><strong>$\${(i.price*i.qty).toFixed(2)}</strong> <button onclick="cart.splice(\${idx},1);renderCart()">✕</button></div></div>\`).join('')||'<p>Bag is empty.</p>';
      const sub=cart.reduce((s,i)=>s+i.price*i.qty,0), disc=promo?(promo.type==='percent'?sub*0.15:Math.min(sub,10)):0, after=Math.max(0,sub-disc), ship=after===0||after>=75?0:6;
      document.getElementById('shipBar').textContent=after>=75?'🎉 Free Express Shipping Unlocked!':'Add $'+(75-after).toFixed(2)+' more for Free Shipping';
      document.getElementById('tot').textContent='$'+(after+ship).toFixed(2);
    }
    async function applyPromo(){ const r=await fetch('/api/promo/validate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:document.getElementById('promo').value})}), d=await r.json(); promo=r.ok?d:null; document.getElementById('promoMsg').textContent=d.message; renderCart(); }
    function openProd(id){ const p=PRODUCTS.find(x=>x.id===id), revs=REVIEWS[id]||[]; document.getElementById('prodBody').innerHTML=\`<div style="display:flex;justify-content:space-between;margin-bottom:12px;"><h2>\${p.title} ($\${p.price})</h2><button class="pill" onclick="closeAll()">✕</button></div><p style="color:#666;margin-bottom:14px;">\${p.description}</p><button class="btn" onclick="addBag('\${p.id}');closeAll();openDrawer('cartDrawer')">Add to Bag</button><h4 style="margin-top:18px;">Customer Reviews (\${revs.length})</h4>\${revs.map(r=>\`<div style="padding:8px;background:#f7f7f6;border-radius:8px;margin-top:6px;font-size:13px;"><strong>\${r.author}:</strong> \${r.text}</div>\`).join('')}<form onsubmit="addRev(event,'\${p.id}')" style="display:grid;gap:6px;margin-top:10px;"><input id="rAuth" placeholder="Your Name" required><input id="rTxt" placeholder="Write a review..." required><button class="pill" type="submit">Post Review</button></form>\`; openModal('prodModal'); }
    async function addRev(e,id){ e.preventDefault(); const r=await fetch('/api/products/'+id+'/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({author:document.getElementById('rAuth').value,rating:5,text:document.getElementById('rTxt').value})}); if(r.ok){ const d=await r.json(); REVIEWS[id]=d.reviews; openProd(id); } }
    function openCheckout(){ if(!cart.length)return alert('Add items first'); openModal('chkModal'); }
    async function placeOrder(e){ e.preventDefault(); const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({customer:document.getElementById('cName').value,email:document.getElementById('cEmail').value,address:document.getElementById('cAddr').value,city:document.getElementById('cCity').value,promoCode:promo?.code,items:cart})}), d=await r.json(); if(!r.ok)return alert(d.error); cart=[]; promo=null; renderCart(); closeAll(); await init(); alert('Order Confirmed! ID: '+d.order.id); }
    async function openOrders(){ const r=await fetch('/api/orders'), d=await r.json(); document.getElementById('ordList').innerHTML=d.orders.map(o=>\`<div style="padding:10px;border:1px solid #eee;border-radius:8px;margin-bottom:8px;"><strong>\${o.id} — \${o.customer} ($\${o.total})</strong><div style="font-size:12px;color:green;">\${o.status}</div></div>\`).join('')||'<p>No orders yet.</p>'; openModal('ordModal'); }
    function openCart(){ renderCart(); openDrawer('cartDrawer'); }
    function openDrawer(id){ closeAll(); document.getElementById('bg').classList.add('open'); document.getElementById(id).classList.add('open'); }
    function openModal(id){ closeAll(); document.getElementById('bg').classList.add('open'); document.getElementById(id).classList.add('open'); }
    function closeAll(){ document.getElementById('bg').classList.remove('open'); document.querySelectorAll('.drawer,.modal').forEach(x=>x.classList.remove('open')); }
    init();
  </script>
</body>
</html>`;
fs.writeFileSync(path.join(__dirname, 'public', 'index.html'), indexHtml, 'utf8');

const adminHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>THREADCRAFT — Executive Store Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root { --bg:#f4f5f7; --card:#fff; --text:#111; --muted:#6b7280; --border:#e5e7eb; --success:#15803d; --warn:#b45309; --danger:#dc2626; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:'Inter',sans-serif; background:var(--bg); color:var(--text); }
    button, input, select { font-family:inherit; } button { cursor:pointer; }
    .layout { display:grid; grid-template-columns:240px 1fr; min-height:100vh; }
    .sidebar { background:#111; color:#fff; padding:24px 18px; display:flex; flex-direction:column; gap:8px; }
    .brand { font-weight:900; font-size:18px; letter-spacing:0.08em; padding:0 10px 18px; border-bottom:1px solid #262626; margin-bottom:10px; }
    .nav-item { background:none; border:none; color:#a3a3a3; text-align:left; padding:11px 14px; border-radius:8px; font-size:14px; font-weight:600; }
    .nav-item:hover, .nav-item.active { background:#222; color:#fff; }
    .sidebar-foot { margin-top:auto; padding-top:16px; border-top:1px solid #262626; }
    .sidebar-foot a { display:block; text-align:center; background:#fff; color:#111; text-decoration:none; padding:10px; border-radius:8px; font-size:13px; font-weight:700; }
    .main { padding:28px 32px; max-width:1320px; }
    .header-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
    .kpi-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-bottom:24px; }
    .kpi { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:20px; }
    .kpi span { font-size:12px; font-weight:700; text-transform:uppercase; color:var(--muted); }
    .kpi strong { display:block; font-size:28px; font-weight:900; margin:6px 0 4px; }
    .panel { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:22px; margin-bottom:22px; }
    .analytics-grid { display:grid; grid-template-columns:1.3fr 0.7fr; gap:20px; margin-bottom:22px; }
    .bar-row { margin-bottom:14px; }
    .bar-label { display:flex; justify-content:space-between; font-size:13px; font-weight:600; margin-bottom:5px; }
    .bar-track { height:10px; background:#eee; border-radius:999px; overflow:hidden; }
    .bar-fill { height:100%; background:#111; border-radius:999px; }
    .split-grid { display:grid; grid-template-columns:340px 1fr; gap:22px; align-items:start; }
    input, select { width:100%; padding:9px 12px; border:1px solid var(--border); border-radius:8px; font-size:13px; margin-bottom:10px; background:#fff; }
    .btn { background:#111; color:#fff; border:none; padding:9px 15px; border-radius:8px; font-size:13px; font-weight:600; }
    .btn-outline { background:#fff; color:#111; border:1px solid var(--border); padding:8px 13px; border-radius:8px; font-size:12px; font-weight:600; }
    .btn-sm { padding:4px 9px; font-size:12px; border-radius:6px; border:1px solid var(--border); background:#f9fafb; font-weight:700; }
    .btn-danger { background:#fee2e2; color:var(--danger); border:none; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:700; }
    table { width:100%; border-collapse:collapse; font-size:13px; }
    th { text-align:left; padding:10px 8px; border-bottom:1px solid var(--border); color:var(--muted); font-size:12px; text-transform:uppercase; }
    td { padding:12px 8px; border-bottom:1px solid #f1f1f1; }
    .pill-low { background:#fef3c7; color:var(--warn); padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700; }
    .pill-ok { background:#dcfce7; color:var(--success); padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700; }
  </style>
</head>
<body>
  <div id="loginView" style="max-width:380px;margin:100px auto;background:#fff;padding:30px;border-radius:16px;border:1px solid var(--border);">
    <div style="font-weight:900;letter-spacing:0.08em;margin-bottom:6px;">THREADCRAFT PRO</div>
    <h2 style="margin-bottom:6px;">Executive Admin Login</h2>
    <p style="font-size:13px;color:var(--muted);margin-bottom:16px;">Password: <strong>admin123</strong></p>
    <input type="password" id="pass" value="admin123">
    <button type="button" class="btn" style="width:100%;" onclick="login()">Unlock Executive Dashboard</button>
    <p id="err" style="color:var(--danger);font-size:12px;margin-top:8px;"></p>
  </div>

  <div id="appView" class="layout" style="display:none;">
    <aside class="sidebar">
      <div class="brand">THREADCRAFT</div>
      <button class="nav-item active" onclick="switchTab('overview', this)">Overview & Analytics</button>
      <button class="nav-item" onclick="switchTab('inventory', this)">Products & Inventory</button>
      <button class="nav-item" onclick="switchTab('orders', this)">Customer Orders</button>
      <div class="sidebar-foot"><a href="/">← Live Storefront</a></div>
    </aside>
    <main class="main">
      <div class="header-row">
        <div><h1>Executive Store Overview</h1><p style="font-size:13px;color:var(--muted);">Real-time Node.js + Express live synchronization</p></div>
        <div style="display:flex;gap:10px;"><button class="btn-outline" onclick="exportOrdersCSV()">Export Orders CSV</button><button class="btn" onclick="loadDashboard()">Refresh Data</button></div>
      </div>
      <div class="kpi-grid">
        <div class="kpi"><span>Total Revenue</span><strong id="kRev">$0.00</strong></div>
        <div class="kpi"><span>Total Orders</span><strong id="kOrd">0</strong></div>
        <div class="kpi"><span>Low Stock Alerts</span><strong id="kLow">0</strong></div>
        <div class="kpi"><span>Newsletter Leads</span><strong id="kSub">0</strong></div>
      </div>
      <div id="tab-overview">
        <div class="analytics-grid">
          <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">Revenue by Collection</h2><div id="categoryChart"></div></div>
          <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">Low Stock Restock Queue</h2><div id="lowStockList"></div></div>
        </div>
        <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">Latest Orders</h2><table><thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody id="recentOrdersTbl"></tbody></table></div>
      </div>
      <div id="tab-inventory" style="display:none;">
        <div class="split-grid">
          <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">+ Publish New Item</h2>
            <form onsubmit="addProduct(event)">
              <input id="pTitle" placeholder="Item Title" required>
              <select id="pCat"><option value="Oversized">Oversized</option><option value="Hoodies">Hoodies</option><option value="Graphic">Graphic</option><option value="Essentials">Essentials</option><option value="Bottoms">Bottoms</option><option value="Accessories">Accessories</option></select>
              <input id="pPrice" type="number" placeholder="Price ($)" required>
              <input id="pStock" type="number" value="30" required>
              <input id="pImg" value="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80">
              <button type="submit" class="btn" style="width:100%;">Publish to Store</button>
            </form>
          </div>
          <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">Live Inventory Control</h2><table><thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th>Action</th></tr></thead><tbody id="inventoryTbl"></tbody></table></div>
        </div>
      </div>
      <div id="tab-orders" style="display:none;">
        <div class="panel"><h2 style="font-size:16px;margin-bottom:14px;">All Customer Orders</h2><table><thead><tr><th>Order ID</th><th>Date</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody id="allOrdersTbl"></tbody></table></div>
      </div>
    </main>
  </div>
  <script>
    let adminKey = '', dashData = null;
    async function login() {
      adminKey = document.getElementById('pass').value.trim();
      const r = await fetch('/api/admin/login', { method:'POST', headers:{'x-admin-key':adminKey} });
      if (!r.ok) { document.getElementById('err').textContent = 'Invalid admin password'; return; }
      document.getElementById('loginView').style.display = 'none';
      document.getElementById('appView').style.display = 'grid';
      loadDashboard();
    }
    function switchTab(tab, btn) {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active')); btn.classList.add('active');
      ['overview','inventory','orders'].forEach(t => document.getElementById('tab-'+t).style.display = t===tab ? 'block' : 'none');
    }
    async function loadDashboard() {
      const r = await fetch('/api/admin/dashboard', { headers:{'x-admin-key':adminKey} });
      dashData = await r.json();
      const { stats, orders, products } = dashData;
      document.getElementById('kRev').textContent = '$' + stats.totalRevenue.toFixed(2);
      document.getElementById('kOrd').textContent = stats.totalOrders;
      document.getElementById('kLow').textContent = stats.lowStock;
      document.getElementById('kSub').textContent = stats.subscribers;
      const cats = stats.byCat || {};
      const maxVal = Math.max(1, ...Object.values(cats));
      document.getElementById('categoryChart').innerHTML = Object.entries(cats).map(([k,v])=>\`<div class="bar-row"><div class="bar-label"><span>\${k}</span><span>$\${v.toFixed(2)}</span></div><div class="bar-track"><div class="bar-fill" style="width:\${(v/maxVal)*100}%"></div></div></div>\`).join('');
      const lows = products.filter(p => p.stock <= 10);
      document.getElementById('lowStockList').innerHTML = lows.length ? lows.map(p=>\`<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;"><span><strong>\${p.title}</strong> (\${p.stock} left)</span><button class="btn-sm" onclick="adjustStock('\${p.id}',\${p.stock+20})">+20 Restock</button></div>\`).join('') : '<p style="color:var(--muted);">Healthy inventory levels.</p>';
      const row = o => \`<tr><td><strong>\${o.id}</strong></td><td>\${o.customer}</td><td>$\${o.total.toFixed(2)}</td><td><select style="margin:0;padding:4px;width:auto;" onchange="updateStatus('\${o.id}',this.value)"><option \${o.status==='Confirmed'?'selected':''}>Confirmed</option><option \${o.status==='Shipped'?'selected':''}>Shipped</option><option \${o.status==='Delivered'?'selected':''}>Delivered</option></select></td></tr>\`;
      document.getElementById('recentOrdersTbl').innerHTML = orders.slice(0,5).map(row).join('') || '<tr><td colspan="4">No orders yet</td></tr>';
      document.getElementById('allOrdersTbl').innerHTML = orders.map(o=>\`<tr><td>\${o.id}</td><td>\${o.date}</td><td>\${o.customer}</td><td>$\${o.total.toFixed(2)}</td><td>\${o.status}</td></tr>\`).join('') || '<tr><td colspan="5">No orders yet</td></tr>';
      document.getElementById('inventoryTbl').innerHTML = products.map(p=>\`<tr><td><strong>\${p.title}</strong></td><td>$\${p.price}</td><td><button class="btn-sm" onclick="adjustStock('\${p.id}',\${p.stock-1})">−</button> <strong style="padding:0 6px;">\${p.stock}</strong> <button class="btn-sm" onclick="adjustStock('\${p.id}',\${p.stock+1})">+</button></td><td>\${p.stock<=10?'<span class="pill-low">Low</span>':'<span class="pill-ok">In Stock</span>'}</td><td><button class="btn-danger" onclick="deleteProduct('\${p.id}')">Delete</button></td></tr>\`).join('');
    }
    async function adjustStock(id, stock) { await fetch(\`/api/admin/products/\${id}\`, { method:'PATCH', headers:{'Content-Type':'application/json','x-admin-key':adminKey}, body:JSON.stringify({stock}) }); loadDashboard(); }
    async function addProduct(e) { e.preventDefault(); await fetch('/api/admin/products', { method:'POST', headers:{'Content-Type':'application/json','x-admin-key':adminKey}, body:JSON.stringify({title:document.getElementById('pTitle').value,category:document.getElementById('pCat').value,price:document.getElementById('pPrice').value,stock:document.getElementById('pStock').value,img:document.getElementById('pImg').value}) }); e.target.reset(); loadDashboard(); }
    async function deleteProduct(id) { await fetch(\`/api/admin/products/\${id}\`, { method:'DELETE', headers:{'x-admin-key':adminKey} }); loadDashboard(); }
    async function updateStatus(id, status) { await fetch(\`/api/admin/orders/\${id}\`, { method:'PATCH', headers:{'Content-Type':'application/json','x-admin-key':adminKey}, body:JSON.stringify({status}) }); }
    function exportOrdersCSV() { if(!dashData||!dashData.orders.length)return alert('No orders yet'); const csv=[['ID','Date','Customer','Total','Status'],...dashData.orders.map(o=>[o.id,o.date,o.customer,o.total,o.status])].map(r=>r.join(',')).join('\\n'); const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='orders.csv'; a.click(); }
  </script>
</body>
</html>`;
fs.writeFileSync(path.join(__dirname, 'public', 'admin.html'), adminHtml, 'utf8');

console.log('✓ Complete Pro Storefront + Backend + Admin Suite created!');