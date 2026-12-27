import { frame, ico } from "./lib.mjs";

const inventoryCss = `
.app{display:flex;height:100%;background:#f1f5f9;color:#0f172a}
.side{width:222px;flex:0 0 222px;background:#0f172a;color:#cbd5e1;padding:20px 14px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:10px;padding:0 6px;color:#fff}
.brand>b{width:34px;height:34px;border-radius:10px;background:#f59e0b;color:#0f172a;display:grid;place-items:center;font-size:18px;font-weight:800}
.brand span{display:flex;flex-direction:column;line-height:1.15}
.brand strong{font-size:18px;font-weight:800;letter-spacing:-.03em}
.brand small{font-size:10.5px;color:#94a3b8;font-weight:500;margin-top:2px}
.navlabel{font:700 10px Consolas,monospace;text-transform:uppercase;letter-spacing:.12em;color:#64748b;margin:22px 10px 8px}
.nav{display:flex;flex-direction:column;gap:3px}
.nav span{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;font-size:13px;color:#94a3b8;font-weight:500}
.nav span .ico{width:17px;height:17px}
.nav span.on{background:rgba(245,158,11,.14);color:#fbbf24;font-weight:600}
.sidefoot{margin-top:auto;border-top:1px solid rgba(255,255,255,.08);padding-top:14px;display:flex;align-items:center;gap:10px}
.avatar{width:34px;height:34px;border-radius:50%;background:#f59e0b;color:#0f172a;display:grid;place-items:center;font-weight:800;font-size:11.5px;flex-shrink:0}
.sidefoot b{display:block;font-size:12.5px;color:#fff;line-height:1.3}
.sidefoot small{font-size:10.5px;color:#94a3b8}
.main{flex:1;min-width:0;display:flex;flex-direction:column}
.topbar{height:62px;flex:0 0 62px;background:#fff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;padding:0 28px}
.crumb{font-size:13px;color:#64748b}.crumb b{color:#0f172a;font-weight:600}
.topright{display:flex;align-items:center;gap:10px}
.searchbox{display:flex;align-items:center;gap:8px;width:260px;height:36px;border-radius:9px;border:1px solid #e2e8f0;background:#f8fafc;padding:0 12px;font-size:12.5px;color:#94a3b8}
.searchbox .ico{width:15px;height:15px}
.tbtn{width:36px;height:36px;border-radius:9px;border:1px solid #e2e8f0;display:grid;place-items:center;color:#475569;position:relative}
.tbtn .ico{width:16px;height:16px}
.tbtn i{position:absolute;top:7px;right:8px;width:6px;height:6px;border-radius:50%;background:#f59e0b}
.content{flex:1;padding:20px 28px;overflow:hidden}
.head{display:flex;align-items:flex-end;justify-content:space-between}
h1{margin:0;font-size:25px;font-weight:800;letter-spacing:-.035em;color:#0f172a}
.sub{margin:5px 0 0;font-size:13px;color:#64748b}
.btn{display:inline-flex;align-items:center;gap:7px;background:#f59e0b;color:#111827;font-size:13px;font-weight:700;padding:10px 16px;border-radius:9px;box-shadow:0 1px 2px rgba(15,23,42,.1)}
.btn .ico{width:15px;height:15px;stroke-width:2.4}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px}
.stat{position:relative;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 16px}
.stat small{font-size:12px;font-weight:600;color:#64748b}
.stat b{display:block;font-size:27px;letter-spacing:-.04em;margin-top:5px;color:#0f172a}
.stat em{display:inline-block;font-style:normal;font-size:11px;font-weight:600;color:#15803d;margin-top:4px}
.stat em.warn{color:#b45309}
.stat .sicon{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:#fef3c7;color:#b45309}
.stat .sicon .ico{width:17px;height:17px}
.stat .sicon.green{background:#dcfce7;color:#15803d}
.stat .sicon.red{background:#fee2e2;color:#b91c1c}
.filters{display:flex;align-items:center;gap:8px;margin-top:14px}
.finput{display:flex;align-items:center;gap:8px;height:36px;width:260px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;padding:0 12px;font-size:12.5px;color:#94a3b8}
.finput .ico{width:15px;height:15px}
.chip{display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;border:1px solid #e2e8f0;background:#fff;font-size:12px;font-weight:600;color:#475569}
.chip.on{background:#0f172a;border-color:#0f172a;color:#fff}
.export{margin-left:auto;display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 13px;border-radius:9px;border:1px solid #e2e8f0;background:#fff;font-size:12.5px;font-weight:600;color:#334155}
.export .ico{width:15px;height:15px}
.panel{background:#fff;border:1px solid #e2e8f0;border-radius:14px;margin-top:12px;overflow:hidden}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th{font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#94a3b8;text-align:left;padding:9px 14px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-weight:700}
td{padding:10px 14px;border-bottom:1px solid #f1f5f9;color:#475569;white-space:nowrap}
tr:last-child td{border-bottom:none}
td b{color:#0f172a;font-weight:600}
.mono{font-family:Consolas,monospace;font-size:11.5px;color:#334155;font-weight:600}
.badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:10.5px;font-weight:700}
.badge:before{content:"";width:5px;height:5px;border-radius:50%;background:currentColor}
.ok{background:#dcfce7;color:#15803d}.low{background:#fef3c7;color:#b45309}.out{background:#fee2e2;color:#b91c1c}
.pfoot{display:flex;align-items:center;justify-content:space-between;padding:9px 14px;font-size:12px;color:#64748b;background:#fcfdfe;border-top:1px solid #f1f5f9}
.pages{display:flex;gap:5px}
.pages span{min-width:26px;height:26px;padding:0 6px;border-radius:7px;border:1px solid #e2e8f0;display:grid;place-items:center;font-weight:600;font-size:11.5px;color:#475569}
.pages span.on{background:#0f172a;color:#fff;border-color:#0f172a}
.rowacts{display:flex;gap:10px;color:#94a3b8}
.rowacts .ico{width:15px;height:15px}
.cols{display:grid;grid-template-columns:1.15fr 1fr;gap:12px;margin-top:12px}
.minicard{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:11px 15px}
.mhead{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#0f172a}
.mhead b{font-weight:700}
.mhead span{font-size:11px;color:#94a3b8}
.barrow{display:grid;grid-template-columns:86px 1fr 48px;align-items:center;gap:10px;margin-top:7px;font-size:11px;color:#64748b}
.track{height:6px;border-radius:999px;background:#eef2f7;overflow:hidden}
.track i{display:block;height:100%;border-radius:999px;background:#f59e0b}
.track i.b{background:#3b82f6}
.track i.g{background:#10b981}
.track i.s{background:#8b5cf6}
.barrow b{text-align:right;color:#334155;font-weight:600}
.alert{display:flex;align-items:center;gap:9px;margin-top:7px;font-size:11.5px;color:#334155}
.alert i{width:24px;height:24px;border-radius:7px;background:#fef3c7;color:#b45309;display:grid;place-items:center;flex-shrink:0}
.alert i .ico{width:13px;height:13px}
.alert b{font-weight:600;color:#0f172a}
.alert small{display:block;font-size:10px;color:#94a3b8}
.alert .restock{margin-left:auto;font-size:10px;font-weight:700;color:#b45309;background:#fef3c7;padding:3px 8px;border-radius:6px}
`;

const inventoryBody = `
<div class="app">
  <aside class="side">
    <div class="brand"><b>O</b><span><strong>Otopart</strong><small>Management System</small></span></div>
    <div class="navlabel">Workspace</div>
    <nav class="nav">
      <span class="on">${ico("grid")} Dashboard</span>
      <span>${ico("box")} Parts catalog</span>
      <span>${ico("layers")} Categories</span>
      <span>${ico("swap")} Stock transactions</span>
      <span>${ico("truck")} Suppliers</span>
      <div class="navlabel" style="margin-left:0">Insights</div>
      <span>${ico("chart")} Reports</span>
      <span>${ico("settings")} Settings</span>
    </nav>
    <div class="sidefoot">
      <span class="avatar">RH</span>
      <span><b>Rahmat H.</b><small>Administrator</small></span>
    </div>
  </aside>

  <div class="main">
    <header class="topbar">
      <div class="crumb">Otopart / <b>Parts inventory</b></div>
      <div class="topright">
        <div class="searchbox">${ico("search")} Search parts, numbers...</div>
        <span class="tbtn">${ico("bell")}<i></i></span>
        <span class="avatar">RH</span>
      </div>
    </header>

    <div class="content">
      <div class="head">
        <div>
          <h1>Parts inventory</h1>
          <p class="sub">Monitor spare-part stock levels across every category.</p>
        </div>
        <span class="btn">${ico("plus")} Add new part</span>
      </div>

      <div class="stats">
        <div class="stat"><small>Total parts</small><b>1,284</b><em>+24 added this month</em><span class="sicon">${ico("box")}</span></div>
        <div class="stat"><small>Stock in today</small><b>86</b><em>+12% vs yesterday</em><span class="sicon green">${ico("swap")}</span></div>
        <div class="stat"><small>Low stock items</small><b>12</b><em class="warn">Below minimum level</em><span class="sicon">${ico("bell")}</span></div>
        <div class="stat"><small>Out of stock</small><b>3</b><em class="warn">Needs immediate restock</em><span class="sicon red">${ico("box")}</span></div>
      </div>

      <div class="filters">
        <div class="finput">${ico("search")} Search by part name or number</div>
        <span class="chip">All categories</span>
        <span class="chip on">All status</span>
        <span class="chip">In stock</span>
        <span class="chip">Low stock</span>
        <span class="chip">Out of stock</span>
        <span class="export">${ico("filter")} Filters</span>
      </div>

      <div class="panel">
        <table>
          <thead>
            <tr><th>Part number</th><th>Part name</th><th>Category</th><th>Supplier</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            <tr><td><span class="mono">BP-1042</span></td><td><b>Brake Pad Front</b></td><td>Braking</td><td>PT Sinar Jaya</td><td>Rp 285.000</td><td><b>128</b></td><td><span class="badge ok">In stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">OF-2210</span></td><td><b>Oil Filter</b></td><td>Filters</td><td>PT Mitra Parts</td><td>Rp 45.000</td><td><b>18</b></td><td><span class="badge low">Low stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">SP-3091</span></td><td><b>Spark Plug Iridium</b></td><td>Engine</td><td>PT Sinar Jaya</td><td>Rp 95.000</td><td><b>0</b></td><td><span class="badge out">Out of stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">AC-1180</span></td><td><b>Air Filter</b></td><td>Filters</td><td>UD Karya Motor</td><td>Rp 68.000</td><td><b>64</b></td><td><span class="badge ok">In stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">CL-4402</span></td><td><b>Clutch Lining</b></td><td>Transmission</td><td>PT Mitra Parts</td><td>Rp 420.000</td><td><b>9</b></td><td><span class="badge low">Low stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">BL-7720</span></td><td><b>Brake Fluid DOT 4</b></td><td>Fluids</td><td>UD Karya Motor</td><td>Rp 38.000</td><td><b>156</b></td><td><span class="badge ok">In stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
            <tr><td><span class="mono">SH-5510</span></td><td><b>Shock Absorber Rear</b></td><td>Suspension</td><td>PT Sinar Jaya</td><td>Rp 540.000</td><td><b>42</b></td><td><span class="badge ok">In stock</span></td><td><span class="rowacts">${ico("edit")}${ico("trash")}</span></td></tr>
          </tbody>
        </table>
        <div class="pfoot">
          <span>Showing 1–7 of 1,284 parts</span>
          <div class="pages"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span>…</span><span>184</span><span>›</span></div>
        </div>
      </div>

      <div class="cols">
        <div class="minicard">
          <div class="mhead"><b>Stock by category</b><span>Share of total stock</span></div>
          <div class="barrow"><span>Braking</span><div class="track"><i style="width:84%"></i></div><b>418</b></div>
          <div class="barrow"><span>Filters</span><div class="track"><i class="b" style="width:62%"></i></div><b>306</b></div>
          <div class="barrow"><span>Engine</span><div class="track"><i class="g" style="width:48%"></i></div><b>241</b></div>
          <div class="barrow"><span>Suspension</span><div class="track"><i class="s" style="width:31%"></i></div><b>154</b></div>
        </div>
        <div class="minicard">
          <div class="mhead"><b>Low-stock alerts</b><span>12 items need attention</span></div>
          <div class="alert"><i>${ico("bell")}</i><span><b>Clutch Lining</b><small>9 left · minimum 15</small></span><span class="restock">Restock</span></div>
          <div class="alert"><i>${ico("bell")}</i><span><b>Oil Filter</b><small>18 left · minimum 25</small></span><span class="restock">Restock</span></div>
          <div class="alert"><i>${ico("bell")}</i><span><b>Spark Plug Iridium</b><small>0 left · minimum 10</small></span><span class="restock">Restock</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
`;

const apiCss = `
.app{display:flex;flex-direction:column;height:100%;background:#081120;color:#cbd5e1;font-size:13px}
.topbar{height:58px;flex:0 0 58px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:#0a1527}
.brand{display:flex;align-items:center;gap:10px;color:#fff;font-weight:800;font-size:17px;letter-spacing:-.02em}
.brand>b{width:30px;height:30px;border-radius:9px;background:#f59e0b;color:#0f172a;display:grid;place-items:center;font-size:16px}
.brand span{font-weight:500;color:#7f97ba;font-size:12px;margin-left:4px;padding:3px 8px;border:1px solid rgba(255,255,255,.12);border-radius:999px;font-family:Consolas,monospace}
.topright{display:flex;align-items:center;gap:10px}
.baseurl{font-family:Consolas,monospace;font-size:12px;color:#93c5fd;background:#0f1d33;border:1px solid rgba(255,255,255,.09);padding:7px 12px;border-radius:8px}
.auth{font-size:12px;font-weight:700;color:#0f172a;background:#fbbf24;padding:8px 14px;border-radius:8px}
.body{display:flex;flex:1;min-height:0}
.side{width:268px;flex:0 0 268px;border-right:1px solid rgba(255,255,255,.07);padding:16px 12px;background:#0a1527;display:flex;flex-direction:column}
.group{font:700 10px Consolas,monospace;letter-spacing:.13em;color:#617a9c;text-transform:uppercase;margin:15px 10px 6px}
.group.first{margin-top:0}
.ep{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:8px;font-family:Consolas,monospace;font-size:11.5px;color:#9fb3cf;position:relative}
.ep.on{background:rgba(251,191,36,.09);color:#fde68a}
.ep.on:before{content:"";position:absolute;left:0;top:7px;bottom:7px;width:2px;border-radius:2px;background:#fbbf24}
.m{font:700 9.5px Consolas,monospace;padding:2px 5px;border-radius:4px;letter-spacing:.03em;flex-shrink:0}
.get{background:rgba(52,211,153,.14);color:#34d399}.post{background:rgba(96,165,250,.14);color:#60a5fa}.put{background:rgba(251,191,36,.14);color:#fbbf24}.del{background:rgba(248,113,113,.14);color:#f87171}
.sidefoot{margin-top:auto;border:1px solid rgba(255,255,255,.08);background:#0d1b31;border-radius:10px;padding:11px 12px;font-size:11.5px;line-height:1.55;color:#8aa2c2}
.sidefoot b{display:block;color:#dbe6f5;font-size:12px;margin-bottom:2px}
.main{flex:1;min-width:0;padding:20px 32px;overflow:hidden}
.mhead{display:flex;align-items:center;gap:12px}
.mhead .m{font-size:12px;padding:4px 9px;border-radius:6px}
.mhead h1{margin:0;font:700 24px Consolas,monospace;color:#f1f5f9;letter-spacing:-.02em}
.copy{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#8aa2c2;border:1px solid rgba(255,255,255,.1);padding:6px 11px;border-radius:7px}
.desc{margin:10px 0 0;font-size:13px;line-height:1.6;color:#93a9c6;max-width:780px}
.seclabel{display:flex;align-items:center;gap:8px;margin:14px 0 7px;font:700 10.5px Consolas,monospace;letter-spacing:.11em;text-transform:uppercase;color:#7f97ba}
.seclabel:after{content:"";flex:1;height:1px;background:rgba(255,255,255,.07)}
table{width:100%;border-collapse:collapse;background:#0c182b;border:1px solid rgba(255,255,255,.08);font-size:12px}
th{text-align:left;padding:7px 13px;font:700 10px Consolas,monospace;color:#6f87a9;text-transform:uppercase;letter-spacing:.08em;background:#0f1d33;border-bottom:1px solid rgba(255,255,255,.07)}
td{padding:7px 13px;border-bottom:1px solid rgba(255,255,255,.05);color:#a9bcd6}
tr:last-child td{border-bottom:none}
td code{font-family:Consolas,monospace;color:#93c5fd;font-size:11.5px}
.req{display:inline-block;padding:1px 6px;border-radius:4px;font:700 9.5px Consolas,monospace;background:rgba(251,191,36,.13);color:#fbbf24;margin-left:5px}
.code{background:#0a1628;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 14px;font-family:Consolas,monospace;font-size:12px;line-height:1.7;color:#cbd5e1;white-space:pre;overflow:hidden}
.k{color:#93c5fd}.s{color:#86efac}.n{color:#fbbf24}.b{color:#f472b6}.p{color:#64748b}
`;

const apiBody = `
<div class="app">
  <header class="topbar">
    <div class="brand"><b>O</b>Otopart API<span>v1.0</span></div>
    <div class="topright">
      <div class="baseurl">https://localhost:7132</div>
      <div class="auth">Authorize · Bearer</div>
    </div>
  </header>

  <div class="body">
    <aside class="side">
      <div class="group first">Spare parts</div>
      <div class="ep on"><span class="m get">GET</span>/api/parts</div>
      <div class="ep"><span class="m get">GET</span>/api/parts/{id}</div>
      <div class="ep"><span class="m post">POST</span>/api/parts</div>
      <div class="ep"><span class="m put">PUT</span>/api/parts/{id}</div>
      <div class="ep"><span class="m del">DEL</span>/api/parts/{id}</div>
      <div class="group">Categories</div>
      <div class="ep"><span class="m get">GET</span>/api/categories</div>
      <div class="ep"><span class="m post">POST</span>/api/categories</div>
      <div class="group">Stock transactions</div>
      <div class="ep"><span class="m get">GET</span>/api/stock-transactions</div>
      <div class="ep"><span class="m post">POST</span>/api/stock-transactions/in</div>
      <div class="ep"><span class="m post">POST</span>/api/stock-transactions/out</div>
      <div class="group">Suppliers</div>
      <div class="ep"><span class="m get">GET</span>/api/suppliers</div>
      <div class="ep"><span class="m post">POST</span>/api/suppliers</div>
      <div class="sidefoot"><b>Repository → Service → Controller</b>Each endpoint returns a consistent JSON envelope with data and pagination metadata.</div>
    </aside>

    <main class="main">
      <div class="mhead">
        <span class="m get">GET</span>
        <h1>/api/parts</h1>
        <span class="copy">Copy path</span>
      </div>
      <p class="desc">Returns a paginated list of spare parts. Results can be filtered by category and searched by part number or name.</p>

      <div class="seclabel">Query parameters</div>
      <table>
        <thead><tr><th>Name</th><th>Type</th><th>Required</th><th>Description</th></tr></thead>
        <tbody>
          <tr><td><code>category</code></td><td>string</td><td>No</td><td>Filter by category slug, for example <code>braking</code>.</td></tr>
          <tr><td><code>search</code></td><td>string</td><td>No</td><td>Match against the part number or part name.</td></tr>
          <tr><td><code>page</code></td><td>integer</td><td>No</td><td>Page number. Defaults to <code>1</code>.</td></tr>
          <tr><td><code>pageSize</code></td><td>integer</td><td>No</td><td>Items per page, maximum 50. Defaults to <code>10</code>.</td></tr>
        </tbody>
      </table>

      <div class="seclabel">Request example</div>
      <div class="code"><span class="k">GET</span> /api/parts?category=braking&amp;page=1&amp;pageSize=10
<span class="k">Accept</span>: application/json
<span class="k">Authorization</span>: Bearer &lt;token&gt;</div>

      <div class="seclabel">Response · 200 OK</div>
      <div class="code">{
  <span class="k">"success"</span><span class="p">:</span> <span class="b">true</span><span class="p">,</span>
  <span class="k">"message"</span><span class="p">:</span> <span class="s">"Parts retrieved successfully"</span><span class="p">,</span>
  <span class="k">"data"</span><span class="p">:</span> [
    <span class="p">{</span>
      <span class="k">"id"</span><span class="p">:</span> <span class="n">1042</span><span class="p">,</span>
      <span class="k">"partNumber"</span><span class="p">:</span> <span class="s">"BP-1042"</span><span class="p">,</span>
      <span class="k">"name"</span><span class="p">:</span> <span class="s">"Brake Pad Front"</span><span class="p">,</span>
      <span class="k">"category"</span><span class="p">:</span> <span class="s">"Braking"</span><span class="p">,</span>
      <span class="k">"price"</span><span class="p">:</span> <span class="n">285000</span><span class="p">,</span>
      <span class="k">"stock"</span><span class="p">:</span> <span class="n">128</span>
    <span class="p">}</span>
  ],
  <span class="k">"meta"</span><span class="p">:</span> <span class="p">{</span> <span class="k">"page"</span><span class="p">:</span> <span class="n">1</span><span class="p">,</span> <span class="k">"pageSize"</span><span class="p">:</span> <span class="n">10</span><span class="p">,</span> <span class="k">"totalItems"</span><span class="p">:</span> <span class="n">1284</span> <span class="p">}</span>
}</div>
    </main>
  </div>
</div>
`;

export function buildOtopartScreenshots(screenshot) {
  screenshot(
    "shot-otopart-inventory",
    frame({ url: "app.otopart.local/parts", css: inventoryCss, body: inventoryBody }),
    1440,
    900,
    "projects/otopart-management-system/inventory.png",
  );
  screenshot(
    "shot-otopart-api",
    frame({ url: "localhost:7132/swagger — Otopart API", css: apiCss, body: apiBody, dark: true }),
    1440,
    900,
    "projects/otopart-management-system/api.png",
  );
}
