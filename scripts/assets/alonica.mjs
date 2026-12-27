import { frame, ico } from "./lib.mjs";

const shellCss = `
.app{height:100%;display:flex;flex-direction:column;background:#fbf4ea;color:#3b2416}
.top{height:60px;flex:0 0 60px;background:#3b2416;color:#fff;display:flex;align-items:center;padding:0 24px;gap:26px}
.brand{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:25px;letter-spacing:-.03em;line-height:1;display:flex;align-items:baseline}
.brand span{font-family:'Segoe UI',sans-serif;font-style:normal;font-size:9.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#d9c3ad;margin-left:12px}
.tabs{display:flex;gap:4px;margin-left:8px}
.tabs span{padding:8px 14px;border-radius:9px;font-size:12.5px;font-weight:600;color:#d9c3ad}
.tabs span.on{background:#fbf4ea;color:#3b2416}
.user{margin-left:auto;display:flex;align-items:center;gap:9px;font-size:12px;color:#e8d4bf}
.uava{width:28px;height:28px;border-radius:50%;background:#f1e0cb;color:#5d3a22;display:grid;place-items:center;font-weight:800;font-size:11px}
`;

const ordersCss = `${shellCss}
.page{flex:1;min-height:0;display:flex;gap:16px;padding:16px 24px}
.workspace{flex:1;min-width:0;display:flex;flex-direction:column}
.whead{display:flex;align-items:center;justify-content:space-between}
h1{margin:0;font-size:22px;font-weight:800;letter-spacing:-.035em;color:#3b2416}
.whead p{margin:3px 0 0;font-size:12px;color:#8a6a54}
.seg{display:inline-flex;background:#f1e0cb;border-radius:9px;padding:3px;gap:2px}
.seg span{padding:6px 13px;border-radius:7px;font-size:11.5px;font-weight:700;color:#8a6a54}
.seg span.on{background:#fffaf3;color:#5d3a22;box-shadow:0 1px 2px rgba(59,36,22,.12)}
.toolbar{display:flex;align-items:center;gap:8px;margin-top:10px}
.cat{padding:7px 13px;border-radius:999px;background:#fffaf3;border:1px solid #eadbc8;font-size:11.5px;font-weight:700;color:#8a6a54}
.cat.on{background:#6b4226;border-color:#6b4226;color:#fff}
.search{margin-left:auto;display:flex;align-items:center;gap:6px;width:178px;height:32px;border-radius:999px;border:1px solid #eadbc8;background:#fffaf3;padding:0 11px;font-size:11px;color:#a48a76}
.search .ico{width:13px;height:13px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:11px}
.item{background:#fffaf3;border:1px solid #eadbc8;border-radius:14px;overflow:hidden}
.item .pic{height:98px;display:grid;place-items:center;font-size:42px;position:relative}
.item .pic b{position:absolute;top:8px;left:8px;font-size:9px;font-weight:700;background:rgba(255,250,243,.92);color:#9a5b2c;padding:3px 7px;border-radius:999px}
.item .body{padding:9px 11px 10px}
.item h3{margin:0;font-size:12.5px;font-weight:800;letter-spacing:-.02em;color:#3b2416}
.item p{margin:3px 0 0;font-size:10px;line-height:1.4;color:#957a66;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .foot{display:flex;align-items:center;justify-content:space-between;margin-top:7px}
.item .price{font-size:12.5px;font-weight:800;color:#3b2416}
.add{width:25px;height:25px;border-radius:8px;background:#6b4226;color:#fff;display:grid;place-items:center;font-size:15px;font-weight:600;line-height:1}
.ticket{width:328px;flex:0 0 328px;display:flex;flex-direction:column;gap:11px}
.order{flex:1;background:#fffaf3;border:1px solid #eadbc8;border-radius:18px;padding:16px;display:flex;flex-direction:column}
.ohead{display:flex;align-items:center;justify-content:space-between}
.ohead h2{margin:0;font-size:19px;font-weight:800;letter-spacing:-.03em}
.obadge{font-size:10px;font-weight:700;background:#f1e0cb;color:#6b4226;padding:4px 9px;border-radius:999px}
.ometa{font-size:11px;color:#957a66;margin-top:4px}
.dash{border-top:1px dashed #e2cfb8;margin:11px 0}
.oi{display:flex;align-items:center;gap:9px;margin-bottom:9px}
.step{display:flex;align-items:center;gap:6px;background:#fbf4ea;border:1px solid #eadbc8;border-radius:8px;padding:2px 5px;font-size:11.5px;font-weight:800;color:#5d3a22;flex-shrink:0}
.step i{font-style:normal;color:#a48a76;font-weight:600;font-size:12px}
.oi .txt{flex:1;min-width:0}
.oi .txt b{display:block;font-size:12px;font-weight:700;color:#3b2416}
.oi .txt small{font-size:10px;color:#957a66}
.oi .amt{font-size:12px;font-weight:700;color:#3b2416}
.note{height:32px;border-radius:9px;border:1px solid #eadbc8;background:#fff;padding:0 10px;display:flex;align-items:center;font-size:11px;color:#a48a76;margin-top:2px}
.totals{margin-top:auto}
.trow{display:flex;justify-content:space-between;font-size:11.5px;color:#8a6a54;margin-top:6px}
.trow.big{margin-top:9px;padding-top:9px;border-top:1px solid #f0e4d5;font-size:17px;font-weight:800;color:#3b2416}
.send{margin-top:10px;background:#6b4226;color:#fff;border-radius:11px;text-align:center;padding:12px;font-size:12.5px;font-weight:700}
.sendnote{text-align:center;font-size:10px;color:#a48a76;margin-top:6px}
.queue{background:#fffaf3;border:1px solid #eadbc8;border-radius:16px;padding:11px 14px 8px}
.qhead{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;color:#3b2416;margin-bottom:5px}
.qhead span{font-size:10px;font-weight:700;color:#9a5b2c}
.qrow{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid #f3e8da;font-size:11px;color:#7b5c47}
.qrow b{font-family:Consolas,monospace;font-size:10.5px;color:#3b2416}
.qbadge{margin-left:auto;font-size:9.5px;font-weight:700;padding:3px 8px;border-radius:999px}
.prep{background:#fef3c7;color:#b45309}.ready{background:#dcfce7;color:#15803d}
`;

const menuCss = `${shellCss}
.page{flex:1;min-height:0;padding:18px 28px;overflow:hidden;background:#fbf4ea}
.phead2{display:flex;align-items:flex-end;justify-content:space-between}
h1{margin:0;font-size:23px;font-weight:800;letter-spacing:-.035em;color:#3b2416}
.phead2 p{margin:4px 0 0;font-size:12px;color:#8a6a54}
.actions{display:flex;gap:8px;align-items:center}
.search{display:flex;align-items:center;gap:7px;width:220px;height:36px;border-radius:9px;border:1px solid #eadbc8;background:#fffaf3;padding:0 12px;font-size:12px;color:#a48a76}
.search .ico{width:14px;height:14px}
.btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 15px;border-radius:9px;background:#6b4226;color:#fff;font-size:12px;font-weight:700}
.btn .ico{width:14px;height:14px}
.cats{display:flex;gap:6px;margin-top:14px}
.cats span{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:999px;border:1px solid #eadbc8;background:#fffaf3;font-size:11.5px;font-weight:700;color:#8a6a54}
.cats span em{font-style:normal;font-family:Consolas,monospace;font-size:10px;color:#b39a86}
.cats span.on{background:#6b4226;border-color:#6b4226;color:#fff}
.cats span.on em{color:#e8d4bf}
.panel{margin-top:12px;background:#fffaf3;border:1px solid #eadbc8;border-radius:16px;overflow:hidden}
table{width:100%;border-collapse:collapse;font-size:12px}
th{text-align:left;padding:11px 16px;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#a48a76;background:#fbf3e8;border-bottom:1px solid #eadbc8}
td{padding:11px 16px;border-bottom:1px solid #f3e8da;color:#6f4f38;vertical-align:middle}
tr:last-child td{border-bottom:none}
.dish{display:flex;align-items:center;gap:11px}
.thumb{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;font-size:21px;flex-shrink:0}
.dish b{display:block;font-size:12.5px;font-weight:800;color:#3b2416}
.dish small{display:block;font-size:10.5px;color:#9a7b63;margin-top:1px}
.cat-chip{display:inline-block;padding:4px 9px;border-radius:999px;background:#f1e0cb;color:#6b4226;font-size:10.5px;font-weight:700}
.price{font-weight:800;color:#3b2416;font-size:12.5px}
.toggle{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:600;color:#3f7a52}
.switch{width:32px;height:18px;border-radius:999px;background:#22c55e;position:relative;flex-shrink:0}
.switch:after{content:"";position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.18)}
.switch.off{background:#d9c8b4}
.switch.off:after{right:auto;left:2px}
.toggle.off{color:#a48a76}
.updated{font-size:11px;color:#957a66}
.acts{display:flex;gap:12px;color:#a48a76}
.acts .ico{width:15px;height:15px}
.pfoot{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-top:1px solid #f0e4d5;font-size:11px;color:#957a66;background:#fdf8f1}
.pages{display:flex;gap:4px}
.pages span{min-width:26px;height:26px;border-radius:7px;border:1px solid #eadbc8;display:grid;place-items:center;font-weight:700;font-size:11px;color:#8a6a54}
.pages span.on{background:#6b4226;border-color:#6b4226;color:#fff}
`;

const menuItems = [
  ["Espresso", "Double shot with a rich crema layer", "Coffee", "Rp 22.000", "☕", "#f3e2ce", true, "2 h ago"],
  ["Cafe Latte", "Espresso with steamed milk and light foam", "Coffee", "Rp 32.000", "🥛", "#efe2d1", true, "3 h ago"],
  ["Matcha Latte", "Japanese matcha with milk or oat milk", "Non-coffee", "Rp 34.000", "🍵", "#e6ead8", true, "Yesterday"],
  ["Chocolate", "Dark cocoa, served hot or iced", "Non-coffee", "Rp 30.000", "🍫", "#ead9c9", true, "Yesterday"],
  ["Croissant", "Butter croissant, baked fresh daily", "Pastry", "Rp 25.000", "🥐", "#f6e7d2", true, "2 d ago"],
  ["Cheesecake", "Classic baked cheesecake slice", "Pastry", "Rp 35.000", "🍰", "#f5e4dc", false, "2 d ago"],
  ["Chicken Toast", "Grilled chicken, cheese, and toasted bread", "Main", "Rp 38.000", "🥪", "#f0e2cf", true, "3 d ago"],
  ["Chicken Ramen", "Clear broth, noodles, and soft egg", "Main", "Rp 45.000", "🍜", "#eadbc8", true, "3 d ago"],
];

const menuRows = menuItems
  .map(
    ([name, desc, category, price, emoji, bg, available, updated]) => `
    <tr>
      <td><div class="dish"><span class="thumb" style="background:${bg}">${emoji}</span><span><b>${name}</b><small>${desc}</small></span></div></td>
      <td><span class="cat-chip">${category}</span></td>
      <td class="price">${price}</td>
      <td><span class="toggle ${available ? "" : "off"}"><span class="switch ${available ? "" : "off"}"></span>${available ? "Available" : "Unavailable"}</span></td>
      <td class="updated">${updated}</td>
      <td><span class="acts">${ico("edit")}${ico("trash")}${ico("more")}</span></td>
    </tr>`,
  )
  .join("");

const ordersBody = `
<div class="app">
  <header class="top">
    <div class="brand">Alonica<span>Order workspace</span></div>
    <nav class="tabs"><span class="on">Orders</span><span>Menu</span><span>Categories</span><span>Daily recap</span><span>Settings</span></nav>
    <div class="user"><span class="uava">S</span>Sari · Cashier</div>
  </header>

  <div class="page">
    <section class="workspace">
      <div class="whead">
        <div><h1>New order</h1><p>Dine in · Table 04 · Order #A-024</p></div>
        <div class="seg"><span class="on">Dine in</span><span>Takeaway</span></div>
      </div>
      <div class="toolbar">
        <span class="cat on">All items</span><span class="cat">Coffee</span><span class="cat">Non-coffee</span><span class="cat">Pastry</span><span class="cat">Main</span>
        <span class="search">${ico("search")} Search the menu...</span>
      </div>
      <div class="grid">
        <div class="item"><div class="pic" style="background:#f3e2ce">☕<b>Popular</b></div><div class="body"><h3>Espresso</h3><p>Double shot, rich crema</p><div class="foot"><span class="price">Rp 22.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#efe2d1">🥛</div><div class="body"><h3>Cafe Latte</h3><p>Espresso, steamed milk</p><div class="foot"><span class="price">Rp 32.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#e6ead8">🍵</div><div class="body"><h3>Matcha Latte</h3><p>Japanese matcha, milk</p><div class="foot"><span class="price">Rp 34.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#ead9c9">🍫</div><div class="body"><h3>Chocolate</h3><p>Dark cocoa, hot or iced</p><div class="foot"><span class="price">Rp 30.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#f6e7d2">🥐</div><div class="body"><h3>Croissant</h3><p>Butter croissant, baked daily</p><div class="foot"><span class="price">Rp 25.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#f5e4dc">🍰</div><div class="body"><h3>Cheesecake</h3><p>Classic baked slice</p><div class="foot"><span class="price">Rp 35.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#f0e2cf">🥪</div><div class="body"><h3>Chicken Toast</h3><p>Grilled chicken, cheese</p><div class="foot"><span class="price">Rp 38.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#eadbc8">🍜</div><div class="body"><h3>Chicken Ramen</h3><p>Clear broth, soft egg</p><div class="foot"><span class="price">Rp 45.000</span><span class="add">+</span></div></div></div>
        <div class="item"><div class="pic" style="background:#f4e6d2">🍟</div><div class="body"><h3>French Fries</h3><p>Crispy cut, sea salt</p><div class="foot"><span class="price">Rp 28.000</span><span class="add">+</span></div></div></div>
      </div>
    </section>

    <aside class="ticket">
      <div class="order">
        <div class="ohead"><h2>Order #A-024</h2><span class="obadge">Dine in</span></div>
        <div class="ometa">Table 04 · 10:42 · Cashier: Sari</div>
        <div class="dash"></div>
        <div class="oi"><span class="step"><i>−</i>2<i>+</i></span><span class="txt"><b>Cafe Latte</b><small>2 × Rp 32.000</small></span><span class="amt">64.000</span></div>
        <div class="oi"><span class="step"><i>−</i>1<i>+</i></span><span class="txt"><b>Croissant</b><small>1 × Rp 25.000</small></span><span class="amt">25.000</span></div>
        <div class="oi"><span class="step"><i>−</i>1<i>+</i></span><span class="txt"><b>Chicken Toast</b><small>1 × Rp 38.000</small></span><span class="amt">38.000</span></div>
        <div class="oi"><span class="step"><i>−</i>1<i>+</i></span><span class="txt"><b>Cheesecake</b><small>1 × Rp 35.000</small></span><span class="amt">35.000</span></div>
        <div class="note">Add an order note...</div>
        <div class="totals">
          <div class="trow"><span>Subtotal</span><span>Rp 162.000</span></div>
          <div class="trow"><span>Tax 10%</span><span>Rp 16.200</span></div>
          <div class="trow big"><span>Total</span><span>Rp 178.200</span></div>
          <div class="send">Send to kitchen →</div>
          <div class="sendnote">Menu availability is re-checked before the order is saved.</div>
        </div>
      </div>

      <div class="queue">
        <div class="qhead">Kitchen queue<span>3 active orders</span></div>
        <div class="qrow"><b>#A-021</b><span>2 items</span><span class="qbadge prep">Preparing</span></div>
        <div class="qrow"><b>#A-023</b><span>1 item</span><span class="qbadge prep">Preparing</span></div>
        <div class="qrow"><b>#A-022</b><span>3 items</span><span class="qbadge ready">Ready</span></div>
      </div>
    </aside>
  </div>
</div>
`;

const menuBody = `
<div class="app">
  <header class="top">
    <div class="brand">Alonica<span>Order workspace</span></div>
    <nav class="tabs"><span>Orders</span><span class="on">Menu</span><span>Categories</span><span>Daily recap</span><span>Settings</span></nav>
    <div class="user"><span class="uava">S</span>Sari · Cashier</div>
  </header>

  <div class="page">
    <div class="phead2">
      <div><h1>Menu management</h1><p>12 items across 4 categories · update prices and availability for the counter.</p></div>
      <div class="actions">
        <span class="search">${ico("search")} Search menu items...</span>
        <span class="btn">${ico("plus")} Add menu item</span>
      </div>
    </div>

    <div class="cats">
      <span class="on">All items <em>12</em></span>
      <span>Coffee <em>3</em></span>
      <span>Non-coffee <em>3</em></span>
      <span>Pastry <em>3</em></span>
      <span>Main <em>3</em></span>
    </div>

    <div class="panel">
      <table>
        <thead>
          <tr><th>Menu item</th><th>Category</th><th>Price</th><th>Availability</th><th>Updated</th><th></th></tr>
        </thead>
        <tbody>${menuRows}</tbody>
      </table>
      <div class="pfoot">
        <span>Showing 8 of 12 menu items</span>
        <div class="pages"><span>‹</span><span class="on">1</span><span>2</span><span>›</span></div>
      </div>
    </div>
  </div>
</div>
`;

export function buildAlonicaScreenshots(screenshot) {
  screenshot(
    "shot-alonica-orders",
    frame({ url: "alonica.local/orders/new", css: ordersCss, body: ordersBody }),
    1440,
    900,
    "projects/alonica-cafe-management-system/orders.png",
  );
  screenshot(
    "shot-alonica-menu",
    frame({ url: "alonica.local/menu", css: menuCss, body: menuBody }),
    1440,
    900,
    "projects/alonica-cafe-management-system/menu.png",
  );
}
