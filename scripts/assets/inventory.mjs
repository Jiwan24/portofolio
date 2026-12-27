import { frame, ico } from "./lib.mjs";

const shellCss = `
.app{height:100%;display:flex;flex-direction:column;background:#f3f7f6;color:#0f172a}
.top{height:60px;flex:0 0 60px;background:#0f3d3a;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 24px}
.brand{display:flex;align-items:center;gap:10px}
.brand>b{width:32px;height:32px;border-radius:9px;background:#5eead4;color:#0f3d3a;display:grid;place-items:center;font-size:16px;font-weight:800}
.brand strong{font-size:18px;font-weight:800;letter-spacing:-.03em;display:block;line-height:1.1}
.brand small{display:block;font-size:9.5px;color:#9fd3cb;letter-spacing:.08em;text-transform:uppercase;margin-top:2px;font-weight:600}
.topright{display:flex;align-items:center;gap:11px;font-size:12px;color:#c3e2dc}
.pill{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);color:#e6f6f3;font-size:11.5px;font-weight:600}
.pill .ico{width:14px;height:14px}
.uava{width:30px;height:30px;border-radius:50%;background:#99f6e4;color:#0f3d3a;display:grid;place-items:center;font-weight:800;font-size:11px}
.shell{flex:1;display:flex;min-height:0}
.side{width:212px;flex:0 0 212px;background:#fff;border-right:1px solid #e2ebe8;padding:16px 12px;display:flex;flex-direction:column}
.navlabel{font:700 9.5px Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;color:#8fa39f;margin:2px 10px 8px}
.nav{display:flex;flex-direction:column;gap:2px}
.nav span{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;font-size:13px;font-weight:500;color:#55706b}
.nav span .ico{width:17px;height:17px}
.nav span.on{background:#e2f4f0;color:#0f766e;font-weight:700}
.nav .gap{height:10px}
.sidefoot{margin-top:auto;border-top:1px solid #edf3f1;padding:12px 8px 2px;font-size:11px;color:#8fa39f;line-height:1.5}
.sidefoot b{display:block;color:#334f4a;font-size:11.5px;font-weight:600}
.main{flex:1;min-width:0;padding:14px 26px 12px;overflow:hidden}
.crumb{font-size:11.5px;color:#7b938e}
.crumb b{color:#0f766e;font-weight:600}
.head{display:flex;align-items:flex-end;justify-content:space-between;margin-top:4px}
h1{margin:0;font-size:24px;font-weight:800;letter-spacing:-.035em}
.sub{margin:4px 0 0;font-size:12.5px;color:#6b7f7b}
.range{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px;border-radius:9px;background:#fff;border:1px solid #dbe7e3;font-size:12px;font-weight:600;color:#33524c}
.range .ico{width:14px;height:14px;color:#0f766e}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px}
.stat{background:#fff;border:1px solid #e2ebe8;border-radius:13px;padding:12px 14px}
.stat small{font-size:11px;font-weight:600;color:#6b7f7b;display:flex;align-items:center;gap:6px}
.stat small .ico{width:14px;height:14px;color:#0f766e}
.stat b{display:block;font-size:25px;letter-spacing:-.04em;margin-top:4px}
.stat em{display:inline-block;font-style:normal;font-size:10.5px;font-weight:600;color:#0f766e;margin-top:3px}
.stat em.warn{color:#b45309}
.panel{background:#fff;border:1px solid #e2ebe8;border-radius:13px;overflow:hidden;display:flex;flex-direction:column}
.phead{display:flex;align-items:center;justify-content:space-between;padding:11px 15px;border-bottom:1px solid #edf3f1}
.phead h3{margin:0;font-size:13.5px;font-weight:700;color:#0f172a}
.phead .link{font-size:11px;font-weight:600;color:#0f766e}
table{width:100%;border-collapse:collapse;font-size:11.5px}
th{text-align:left;padding:8px 15px;font-size:9.5px;font-weight:700;color:#8fa39f;text-transform:uppercase;letter-spacing:.06em;background:#f8fbfa;border-bottom:1px solid #edf3f1}
td{padding:11px 15px;border-bottom:1px solid #f2f7f5;color:#55706b}
tr:last-child td{border-bottom:none}
td b{color:#0f172a;font-weight:600}
.mono{font-family:Consolas,monospace;font-size:11px;font-weight:700}
.tag{display:inline-block;padding:2px 7px;border-radius:5px;font-size:9.5px;font-weight:700}
.in{background:#dcfce7;color:#15803d}.out{background:#fee2e2;color:#b91c1c}
.qty{font-family:Consolas,monospace;font-weight:700;font-size:11.5px}
.qty.plus{color:#15803d}.qty.minus{color:#b91c1c}
`;

const dashboardCss = `${shellCss}
.cols{display:grid;grid-template-columns:1.6fr 1fr;gap:12px;margin-top:12px}
.pfoot{padding:8px 15px;font-size:11px;color:#7b938e;display:flex;justify-content:space-between;align-items:center;margin-top:auto;border-top:1px solid #f2f7f5}
.pfoot b{color:#0f766e;font-weight:600}
.low{padding:12px 15px 14px;display:flex;flex-direction:column;justify-content:space-between;flex:1;gap:10px}
.lowrow{display:flex;align-items:center;gap:10px}
.lowrow .name{flex:1;min-width:0}
.lowrow b{display:block;font-size:11.5px;color:#0f172a;font-weight:600}
.lowrow small{display:block;font-size:10px;color:#8fa39f;margin-top:1px}
.lowrow .meter{width:76px;flex-shrink:0}
.lowrow .meter span{display:block;text-align:right;font:700 10.5px Consolas,monospace;color:#b45309;margin-bottom:3px}
.track{height:5px;border-radius:999px;background:#eef4f2;overflow:hidden}
.track i{display:block;height:100%;border-radius:999px;background:#f59e0b}
.track i.red{background:#ef4444}
.chart{margin-top:12px;padding:11px 15px 12px}
.bars{display:flex;align-items:flex-end;height:120px;margin-top:6px}
.daycol{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:100%}
.daycol .bar{width:44px;border-radius:6px 6px 3px 3px;background:#ccfbf1;border:1px solid #99f6e4}
.daycol .bar.on{background:#0f766e;border-color:#0f766e}
.daycol em{font-style:normal;font:700 10px Consolas,monospace;color:#55706b}
.daycol small{font-size:10px;color:#8fa39f;font-weight:600}
`;

const dashboardBody = `
<div class="app">
  <header class="top">
    <div class="brand"><b>I</b><span><strong>Inventory</strong><small>Management System</small></span></div>
    <div class="topright">
      <span class="pill">${ico("calendar")} Today · 24 Jun</span>
      <span class="pill">Warehouse 01</span>
      <span class="uava">AD</span>
      <span>Admin</span>
    </div>
  </header>
  <div class="shell">
    <aside class="side">
      <div class="navlabel">Main menu</div>
      <nav class="nav">
        <span class="on">${ico("grid")} Dashboard</span>
        <span>${ico("box")} Items</span>
        <span>${ico("swap")} Stock in</span>
        <span>${ico("swap")} Stock out</span>
        <span>${ico("chart")} Reports</span>
        <span>${ico("truck")} Suppliers</span>
        <div class="gap"></div>
        <div class="navlabel" style="margin-left:0">System</div>
        <span>${ico("settings")} Settings</span>
      </nav>
      <div class="sidefoot"><b>ASP.NET Web Forms</b>.NET Framework · SQL Server<br>Stored procedures · DAO pattern</div>
    </aside>

    <main class="main">
      <div class="crumb">Home / <b>Dashboard</b></div>
      <div class="head">
        <div><h1>Dashboard</h1><p class="sub">Stock summary for Warehouse 01</p></div>
        <span class="range">${ico("calendar")} Last 7 days</span>
      </div>

      <div class="stats">
        <div class="stat"><small>${ico("box")} Total items</small><b>842</b><em>Active SKUs</em></div>
        <div class="stat"><small>${ico("swap")} Stock in today</small><b>126</b><em>+18% vs yesterday</em></div>
        <div class="stat"><small>${ico("swap")} Stock out today</small><b>74</b><em>12 documents</em></div>
        <div class="stat"><small>${ico("bell")} Low stock</small><b>16</b><em class="warn">Needs reorder</em></div>
      </div>

      <div class="cols">
        <div class="panel">
          <div class="phead"><h3>Recent stock movements</h3><span class="link">View all →</span></div>
          <table>
            <thead><tr><th>Document</th><th>Item</th><th>Type</th><th>Qty</th><th>Time</th></tr></thead>
            <tbody>
              <tr><td><b class="mono">IN-24086</b></td><td>Bearing 6204</td><td><span class="tag in">IN</span></td><td><span class="qty plus">+40</span></td><td>09:42</td></tr>
              <tr><td><b class="mono">OUT-24055</b></td><td>V-Belt A-42</td><td><span class="tag out">OUT</span></td><td><span class="qty minus">−12</span></td><td>09:15</td></tr>
              <tr><td><b class="mono">IN-24085</b></td><td>Hydraulic Oil 1L</td><td><span class="tag in">IN</span></td><td><span class="qty plus">+24</span></td><td>08:50</td></tr>
              <tr><td><b class="mono">OUT-24054</b></td><td>Air Filter</td><td><span class="tag out">OUT</span></td><td><span class="qty minus">−6</span></td><td>08:24</td></tr>
              <tr><td><b class="mono">IN-24084</b></td><td>Seal Kit</td><td><span class="tag in">IN</span></td><td><span class="qty plus">+15</span></td><td>08:02</td></tr>
              <tr><td><b class="mono">OUT-24053</b></td><td>Bearing 6204</td><td><span class="tag out">OUT</span></td><td><span class="qty minus">−4</span></td><td>07:40</td></tr>
            </tbody>
          </table>
          <div class="pfoot"><span>Showing 6 of <b>48</b> movements today</span><span>Updated 09:45</span></div>
        </div>

        <div class="panel">
          <div class="phead"><h3>Low stock items</h3><span class="link">16 items</span></div>
          <div class="low">
            <div class="lowrow"><div class="name"><b>Bearing 6204</b><small>Minimum 20 pcs</small></div><div class="meter"><span>8 left</span><div class="track"><i style="width:40%"></i></div></div></div>
            <div class="lowrow"><div class="name"><b>V-Belt A-42</b><small>Minimum 15 pcs</small></div><div class="meter"><span>5 left</span><div class="track"><i style="width:33%"></i></div></div></div>
            <div class="lowrow"><div class="name"><b>Air Filter</b><small>Minimum 12 pcs</small></div><div class="meter"><span>4 left</span><div class="track"><i style="width:33%"></i></div></div></div>
            <div class="lowrow"><div class="name"><b>Seal Kit</b><small>Minimum 10 pcs</small></div><div class="meter"><span>3 left</span><div class="track"><i style="width:30%"></i></div></div></div>
            <div class="lowrow"><div class="name"><b>Hydraulic Hose</b><small>Minimum 8 pcs</small></div><div class="meter"><span style="color:#b91c1c">0 left</span><div class="track"><i class="red" style="width:4%"></i></div></div></div>
          </div>
        </div>
      </div>

      <div class="panel chart">
        <div class="phead" style="padding:0 0 4px;border:none"><h3>Stock movement · last 7 days</h3><span class="link">412 pcs moved</span></div>
        <div class="bars">
          <div class="daycol"><em>42</em><div class="bar" style="height:52px"></div><small>Mon</small></div>
          <div class="daycol"><em>68</em><div class="bar" style="height:78px"></div><small>Tue</small></div>
          <div class="daycol"><em>36</em><div class="bar" style="height:44px"></div><small>Wed</small></div>
          <div class="daycol"><em>78</em><div class="bar on" style="height:90px"></div><small>Thu</small></div>
          <div class="daycol"><em>58</em><div class="bar" style="height:68px"></div><small>Fri</small></div>
          <div class="daycol"><em>28</em><div class="bar" style="height:36px"></div><small>Sat</small></div>
          <div class="daycol"><em>64</em><div class="bar" style="height:74px"></div><small>Sun</small></div>
        </div>
      </div>
    </main>
  </div>
</div>
`;

const stockCss = `${shellCss}
.ghost{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:9px;background:#fff;border:1px solid #dbe7e3;font-size:12px;font-weight:600;color:#33524c}
.ghost .ico{width:14px;height:14px;color:#0f766e}
.grid{display:grid;grid-template-columns:0.92fr 1.18fr;gap:12px;margin-top:10px;align-items:stretch}
.stack{display:flex;flex-direction:column;gap:10px}
.card{background:#fff;border:1px solid #e2ebe8;border-radius:13px;overflow:hidden}
.chead{display:flex;align-items:center;justify-content:space-between;padding:9px 15px;border-bottom:1px solid #edf3f1}
.chead h3{margin:0;font-size:13.5px;font-weight:700}
.chead .doc{font:600 10px Consolas,monospace;color:#6b7f7b;background:#f3f7f6;padding:3px 8px;border-radius:6px}
.fbody{padding:9px 15px 10px}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:7px}
label{display:block;font-size:10.5px;font-weight:700;color:#55706b;margin-bottom:3px}
.inp{height:33px;border-radius:8px;border:1px solid #d9e5e1;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:12px;color:#0f172a;font-weight:500;margin-bottom:7px}
.inp.ro{background:#f6faf9;color:#55706b;font-family:Consolas,monospace;font-weight:600}
.focus{box-shadow:0 0 0 3px rgba(15,118,110,.12);border-color:#0f766e}
.inp .aux{font:600 10px Consolas,monospace;color:#8fa39f}
.inp .caret{color:#8fa39f;font-size:9px}
textarea.inp{display:block;width:100%;height:44px;padding:7px 10px;line-height:1.45;margin-bottom:0;resize:none;outline:none;font-family:inherit;font-size:12px;font-weight:400}
textarea.inp:focus{border-color:#0f766e;box-shadow:0 0 0 3px rgba(15,118,110,.12)}
.preview{display:flex;align-items:center;justify-content:space-between;background:#f3faf8;border:1px dashed #b9ddd5;border-radius:9px;padding:6px 12px;margin-top:8px;font-size:11.5px;color:#47645e}
.preview b{color:#0f172a;font-weight:700;margin-left:4px}
.preview b.ok{color:#0f766e;font-family:Consolas,monospace;font-size:13px}
.preview .arrow{color:#0f766e;font-size:14px}
.factions{display:flex;gap:8px;margin-top:8px}
.factions .btn{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 15px;border-radius:9px;background:#0f766e;color:#fff;font-size:12.5px;font-weight:700}
.factions .btn .ico{width:14px;height:14px}
.factions .btn.ghost{background:#fff;color:#33524c;border:1px solid #d9e5e1}
.tip{padding:10px 14px;font-size:11.5px;line-height:1.55;color:#55706b;display:flex;gap:9px;align-items:flex-start}
.tip .ico{width:15px;height:15px;color:#0f766e;margin-top:2px}
.tip b{color:#0f172a;font-weight:600;display:block;margin-bottom:1px}
.tabs{display:inline-flex;background:#f3f7f6;border-radius:8px;padding:2px;gap:2px}
.tabs span{font-size:10.5px;font-weight:600;color:#6b7f7b;padding:4px 9px;border-radius:6px}
.tabs span.on{background:#fff;color:#0f766e;box-shadow:0 1px 2px rgba(15,23,42,.08)}
.hist{display:flex;flex-direction:column;flex:1}
.hist td{padding:9px 15px}
.hfoot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding:9px 15px;border-top:1px solid #edf3f1;background:#fafcfc;font-size:11px;color:#6b7f7b}
.hfoot b{color:#0f766e;font-weight:700}
.pager{display:flex;gap:4px}
.pager span{min-width:24px;height:24px;padding:0 5px;border-radius:6px;border:1px solid #dbe7e3;display:grid;place-items:center;font-size:10.5px;font-weight:600;color:#55706b}
.pager span.on{background:#0f766e;border-color:#0f766e;color:#fff}
.ledger{margin-top:10px}
.ledger td{padding:8px 15px}
.ledger .balance{font-family:Consolas,monospace;font-weight:700;color:#0f172a}
`;

const stockBody = `
<div class="app">
  <header class="top">
    <div class="brand"><b>I</b><span><strong>Inventory</strong><small>Management System</small></span></div>
    <div class="topright">
      <span class="pill">${ico("calendar")} Today · 24 Jun</span>
      <span class="pill">Warehouse 01</span>
      <span class="uava">AD</span>
      <span>Admin</span>
    </div>
  </header>
  <div class="shell">
    <aside class="side">
      <div class="navlabel">Main menu</div>
      <nav class="nav">
        <span>${ico("grid")} Dashboard</span>
        <span>${ico("box")} Items</span>
        <span class="on">${ico("swap")} Stock in</span>
        <span>${ico("swap")} Stock out</span>
        <span>${ico("chart")} Reports</span>
        <span>${ico("truck")} Suppliers</span>
        <div class="gap"></div>
        <div class="navlabel" style="margin-left:0">System</div>
        <span>${ico("settings")} Settings</span>
      </nav>
      <div class="sidefoot"><b>ASP.NET Web Forms</b>.NET Framework · SQL Server<br>Stored procedures · DAO pattern</div>
    </aside>

    <main class="main">
      <div class="crumb">Home / Stock / <b>Stock In</b></div>
      <div class="head">
        <div><h1>Stock In</h1><p class="sub">Record incoming stock from a supplier.</p></div>
        <span class="ghost">${ico("chart")} View stock report</span>
      </div>

      <div class="grid">
        <div class="stack">
          <div class="card">
            <div class="chead"><h3>New stock receipt</h3><span class="doc">Auto doc · IN-24087</span></div>
            <div class="fbody">
              <div class="frow">
                <div><label>Document no.</label><div class="inp ro">IN-24087</div></div>
                <div><label>Date</label><div class="inp">24/06/2025<span class="aux">dd/mm/yyyy</span></div></div>
              </div>
              <div class="frow">
                <div><label>Item</label><div class="inp focus">Bearing 6204<span class="caret">▼</span></div></div>
                <div><label>Quantity</label><div class="inp">40<span class="aux">pcs</span></div></div>
              </div>
              <div class="frow">
                <div><label>Supplier</label><div class="inp">PT Sinar Jaya<span class="caret">▼</span></div></div>
                <div><label>Received by</label><div class="inp ro">Admin</div></div>
              </div>
              <label>Notes</label>
              <textarea class="inp">Monthly restock for Warehouse 01</textarea>
              <div class="preview">
                <span>Current stock <b>8 pcs</b></span>
                <span class="arrow">→</span>
                <span>After receipt <b class="ok">48 pcs</b></span>
              </div>
              <div class="factions">
                <span class="btn">${ico("check")} Save stock in</span>
                <span class="btn ghost">Reset</span>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="tip">
              ${ico("lock")}
              <span><b>One atomic stored procedure</b>The receipt row and the stock quantity update are written together, so a document can never be saved without updating the item balance.</span>
            </div>
          </div>
        </div>

        <div class="card hist">
          <div class="chead">
            <h3>Stock-in history</h3>
            <div class="tabs"><span class="on">All</span><span>Today</span><span>This week</span></div>
          </div>
          <table>
            <thead><tr><th>Document</th><th>Item</th><th>Supplier</th><th>Qty</th><th>Date</th></tr></thead>
            <tbody>
              <tr><td><b class="mono">IN-24086</b></td><td><b>Bearing 6204</b></td><td>PT Sinar Jaya</td><td><span class="qty plus">+40</span></td><td>24 Jun</td></tr>
              <tr><td><b class="mono">IN-24085</b></td><td><b>Hydraulic Oil 1L</b></td><td>PT Mitra Parts</td><td><span class="qty plus">+24</span></td><td>24 Jun</td></tr>
              <tr><td><b class="mono">IN-24083</b></td><td><b>V-Belt A-42</b></td><td>UD Karya Motor</td><td><span class="qty plus">+15</span></td><td>23 Jun</td></tr>
              <tr><td><b class="mono">IN-24081</b></td><td><b>Seal Kit</b></td><td>PT Sinar Jaya</td><td><span class="qty plus">+30</span></td><td>23 Jun</td></tr>
              <tr><td><b class="mono">IN-24079</b></td><td><b>Bearing 6204</b></td><td>PT Sinar Jaya</td><td><span class="qty plus">+20</span></td><td>21 Jun</td></tr>
              <tr><td><b class="mono">IN-24078</b></td><td><b>Air Filter</b></td><td>PT Mitra Parts</td><td><span class="qty plus">+18</span></td><td>21 Jun</td></tr>
              <tr><td><b class="mono">IN-24076</b></td><td><b>Grease 1kg</b></td><td>UD Karya Motor</td><td><span class="qty plus">+12</span></td><td>20 Jun</td></tr>
              <tr><td><b class="mono">IN-24074</b></td><td><b>Hydraulic Hose</b></td><td>PT Sinar Jaya</td><td><span class="qty plus">+6</span></td><td>20 Jun</td></tr>
            </tbody>
          </table>
          <div class="hfoot">
            <span>Total received this week <b>248 pcs</b></span>
            <div class="pager"><span>‹</span><span class="on">1</span><span>2</span><span>3</span><span>›</span></div>
          </div>
        </div>
      </div>

      <div class="panel ledger">
        <div class="phead"><h3>Stock card · Bearing 6204</h3><span class="link">View full history →</span></div>
        <table>
          <thead><tr><th>Date</th><th>Document</th><th>Description</th><th>In</th><th>Out</th><th>Balance</th></tr></thead>
          <tbody>
            <tr><td>18 Jun 2025</td><td><b class="mono">IN-24079</b></td><td>Purchase from PT Sinar Jaya</td><td><span class="qty plus">+20</span></td><td>—</td><td class="balance">32</td></tr>
            <tr><td>20 Jun 2025</td><td><b class="mono">OUT-24044</b></td><td>Workshop requisition W-104</td><td>—</td><td><span class="qty minus">−16</span></td><td class="balance">16</td></tr>
            <tr><td>22 Jun 2025</td><td><b class="mono">OUT-24049</b></td><td>Workshop requisition W-109</td><td>—</td><td><span class="qty minus">−6</span></td><td class="balance">10</td></tr>
            <tr><td>23 Jun 2025</td><td><b class="mono">OUT-24052</b></td><td>Workshop requisition W-115</td><td>—</td><td><span class="qty minus">−2</span></td><td class="balance">8</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</div>
`;

export function buildInventoryScreenshots(screenshot) {
  screenshot(
    "shot-inventory-dashboard",
    frame({ url: "inventory.local/dashboard", css: dashboardCss, body: dashboardBody }),
    1440,
    900,
    "projects/inventory-management-system/dashboard.png",
  );
  screenshot(
    "shot-inventory-stock",
    frame({ url: "inventory.local/stock/in", css: stockCss, body: stockBody }),
    1440,
    900,
    "projects/inventory-management-system/stock.png",
  );
}
