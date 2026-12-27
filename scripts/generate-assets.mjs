import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const PUBLIC_DIR = path.join(ROOT, "public");
const TEMP_DIR = path.join(os.tmpdir(), "porto-asset-build");
const PROFILE_DIR = path.join(os.tmpdir(), "porto-edge-profile");

const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

const EDGE = EDGE_CANDIDATES.find((candidate) => existsSync(candidate));
if (!EDGE) {
  throw new Error(
    "No Chromium browser found. Set EDGE_PATH to Chrome or Edge and rerun.",
  );
}

const BASE_CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden}
body{font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
`;

const htmlDoc = (css, body, extra = "") =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}${extra}${css}</style></head><body>${body}</body></html>`;

function run(args, label) {
  const result = spawnSync(EDGE, args, {
    encoding: "utf8",
    timeout: 120_000,
    windowsHide: true,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${label} failed (exit ${result.status}): ${result.stderr}`);
  }
}

function screenshot(name, html, width, height, relativeOut) {
  mkdirSync(TEMP_DIR, { recursive: true });
  mkdirSync(PROFILE_DIR, { recursive: true });
  const htmlPath = path.join(TEMP_DIR, `${name}.html`);
  const outPath = path.join(PUBLIC_DIR, relativeOut);
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(htmlPath, html, "utf8");

  if (existsSync(outPath)) rmSync(outPath);

  run(
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${width},${height}`,
      `--screenshot=${outPath}`,
      `--user-data-dir=${PROFILE_DIR}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      pathToFileURL(htmlPath).href,
    ],
    name,
  );

  if (!existsSync(outPath) || statSync(outPath).size === 0) {
    throw new Error(`${name}: screenshot was not written to ${outPath}`);
  }
  console.log(
    `  ✓ ${relativeOut} (${width}×${height}, ${Math.round(statSync(outPath).size / 1024)} KB)`,
  );
}

function printPdf(name, html, relativeOut) {
  mkdirSync(TEMP_DIR, { recursive: true });
  mkdirSync(PROFILE_DIR, { recursive: true });
  const htmlPath = path.join(TEMP_DIR, `${name}.html`);
  const outPath = path.join(PUBLIC_DIR, relativeOut);
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(htmlPath, html, "utf8");
  if (existsSync(outPath)) rmSync(outPath);

  run(
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${outPath}`,
      `--user-data-dir=${PROFILE_DIR}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      pathToFileURL(htmlPath).href,
    ],
    name,
  );

  if (!existsSync(outPath) || statSync(outPath).size === 0) {
    throw new Error(`${name}: PDF was not written to ${outPath}`);
  }
  console.log(`  ✓ ${relativeOut} (${Math.round(statSync(outPath).size / 1024)} KB)`);
}

/* -------------------------------------------------------------------------- */
/* Portrait                                                                   */
/* -------------------------------------------------------------------------- */

function buildPortrait() {
  const svg = `
<svg width="800" height="1000" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07111f"/>
      <stop offset="1" stop-color="#11233e"/>
    </linearGradient>
    <linearGradient id="blazer" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1d4ed8"/>
      <stop offset="1" stop-color="#16368f"/>
    </linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#07111f" stop-opacity="0"/>
      <stop offset="1" stop-color="#07111f" stop-opacity=".55"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,.055)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <rect width="800" height="1000" fill="url(#grid)"/>
  <circle cx="642" cy="196" r="262" fill="#2563eb" opacity=".34"/>
  <circle cx="642" cy="196" r="196" fill="none" stroke="#93c5fd" stroke-opacity=".28" stroke-width="2"/>
  <circle cx="104" cy="842" r="220" fill="#38bdf8" opacity=".08"/>
  <circle cx="692" cy="700" r="10" fill="#93c5fd" opacity=".6"/>
  <circle cx="724" cy="648" r="4" fill="#93c5fd" opacity=".4"/>

  <path d="M86 1000 C 98 822 220 730 400 730 C 580 730 702 822 714 1000 Z" fill="url(#blazer)"/>
  <path d="M244 790 C 270 748 320 730 400 730 C 480 730 530 748 556 790 L 520 850 L 280 850 Z" fill="#1e40af" opacity=".55"/>
  <path d="M300 758 L400 924 L500 758 C 460 720 340 720 300 758 Z" fill="#f8fafc"/>
  <path d="M300 754 L400 924 L352 938 L252 790 Z" fill="#172554"/>
  <path d="M500 754 L400 924 L448 938 L548 790 Z" fill="#1e3a8a"/>
  <path d="M368 898 L400 940 L432 898 L416 880 H384 Z" fill="#0f1b2d"/>

  <path d="M346 596 H454 V724 C454 754 346 754 346 724 Z" fill="#d99a6c"/>
  <path d="M346 636 C378 668 422 668 454 636 V694 C414 718 386 718 346 694 Z" fill="#c58659" opacity=".5"/>

  <ellipse cx="256" cy="492" rx="27" ry="39" fill="#e3aa7b"/>
  <ellipse cx="544" cy="492" rx="27" ry="39" fill="#e3aa7b"/>
  <ellipse cx="260" cy="496" rx="11" ry="19" fill="#c58659" opacity=".55"/>
  <ellipse cx="540" cy="496" rx="11" ry="19" fill="#c58659" opacity=".55"/>

  <path d="M260 470 C260 350 330 300 400 300 C470 300 540 350 540 470 C540 600 480 680 400 680 C320 680 260 600 260 470 Z" fill="#e7b183"/>
  <path d="M462 320 C516 356 540 410 540 490 C540 590 486 660 422 676 C474 620 500 540 500 460 C500 400 486 356 462 320 Z" fill="#d99a6c" opacity=".34"/>

  <path d="M256 484 C240 360 318 280 405 280 C502 280 562 362 544 488 C528 436 492 408 452 402 C400 394 342 404 300 440 C282 456 268 472 256 484 Z" fill="#172033"/>
  <path d="M286 422 C332 360 440 338 512 402 C468 364 380 352 320 398 Z" fill="#283652" opacity=".85"/>
  <path d="M300 352 C340 318 430 308 492 350" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" opacity=".55"/>

  <path d="M306 446 Q344 428 382 443" fill="none" stroke="#172033" stroke-width="11" stroke-linecap="round"/>
  <path d="M418 443 Q456 428 494 446" fill="none" stroke="#172033" stroke-width="11" stroke-linecap="round"/>

  <ellipse cx="344" cy="492" rx="9" ry="10.5" fill="#172033"/>
  <ellipse cx="460" cy="492" rx="9" ry="10.5" fill="#172033"/>
  <circle cx="347" cy="488" r="3" fill="#fff" opacity=".85"/>
  <circle cx="463" cy="488" r="3" fill="#fff" opacity=".85"/>

  <rect x="290" y="456" width="98" height="68" rx="20" fill="rgba(255,255,255,.12)" stroke="#0f1b2d" stroke-width="7"/>
  <rect x="412" y="456" width="98" height="68" rx="20" fill="rgba(255,255,255,.12)" stroke="#0f1b2d" stroke-width="7"/>
  <path d="M388 482 Q400 474 412 482" fill="none" stroke="#0f1b2d" stroke-width="7" stroke-linecap="round"/>
  <path d="M290 480 L258 470" fill="none" stroke="#0f1b2d" stroke-width="7" stroke-linecap="round"/>
  <path d="M510 480 L542 470" fill="none" stroke="#0f1b2d" stroke-width="7" stroke-linecap="round"/>

  <path d="M400 502 C394 530 389 548 398 556 C405 561 414 558 419 552" fill="none" stroke="#b97a4e" stroke-width="6" stroke-linecap="round"/>
  <path d="M360 598 Q400 628 442 596" fill="none" stroke="#8c4a32" stroke-width="7" stroke-linecap="round"/>
  <path d="M374 606 Q400 620 428 604" fill="none" stroke="#c58659" stroke-width="5" stroke-linecap="round" opacity=".65"/>

  <path d="M300 760 L438 760" stroke="#93c5fd" stroke-width="3" opacity=".4"/>
  <rect x="0" y="860" width="800" height="140" fill="url(#fade)"/>
</svg>`;

  screenshot(
    "portrait",
    `<!doctype html><html><head><style>html,body{margin:0;width:800px;height:1000px;overflow:hidden;background:#07111f}svg{display:block}</style></head><body>${svg}</body></html>`,
    800,
    1000,
    "profile/rahmat-hidayat.png",
  );
}

/* -------------------------------------------------------------------------- */
/* Covers                                                                     */
/* -------------------------------------------------------------------------- */

function buildOtopartCover() {
  const html = htmlDoc(
    `
body{width:1600px;height:1000px;overflow:hidden;position:relative;color:#fff;
  background:radial-gradient(900px 700px at 88% 6%, rgba(245,158,11,.24), transparent 62%),
             linear-gradient(135deg,#081120 0%,#0d1a2e 58%,#15253d 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:64px 64px;mask-image:linear-gradient(90deg,#000,transparent 88%)}
.copy{position:absolute;left:84px;top:150px;width:600px}
.kicker{display:inline-flex;align-items:center;gap:14px;font:600 19px Consolas,monospace;color:#fbbf24}
.kicker:before{content:"";width:36px;height:2px;background:#fbbf24}
h1{font-size:128px;line-height:.92;letter-spacing:-.06em;margin:38px 0 0;font-weight:800}
.sub{font-size:39px;line-height:1.12;font-weight:600;color:#e2e8f0;margin-top:16px;letter-spacing:-.03em}
.line{font-size:23px;line-height:1.55;color:#94a3b8;margin-top:28px;max-width:520px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.chips span{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);border-radius:999px;padding:9px 17px;font-size:18px;color:#e2e8f0}
.foot{position:absolute;left:84px;bottom:66px;display:flex;gap:42px}
.foot small{display:block;font:600 14px Consolas,monospace;color:#94a3b8;margin-bottom:5px}
.foot b{font-size:25px;font-weight:700;color:#fff}
.window{position:absolute;left:736px;top:118px;width:800px;height:800px;border-radius:26px;background:#f8fafc;overflow:hidden;box-shadow:0 46px 100px rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.16);color:#0f172a}
.chrome{height:42px;background:#e9eef5;border-bottom:1px solid #d8e0ea;display:flex;align-items:center;gap:16px;padding:0 18px}
.dots{display:flex;gap:7px}.dots i{width:10px;height:10px;border-radius:50%;background:#f87171}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#34d399}
.url{flex:1;height:24px;border-radius:7px;background:#fff;border:1px solid #d8e0ea;display:flex;align-items:center;padding:0 12px;font-size:12px;color:#64748b}
.app{display:flex;height:758px}
.side{width:164px;background:#0f172a;color:#cbd5e1;padding:22px 16px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:9px;font-size:19px;font-weight:800;color:#fff;letter-spacing:-.03em}
.logo b{width:28px;height:28px;border-radius:8px;background:#f59e0b;color:#0f172a;display:grid;place-items:center;font-size:16px}
.nav{display:flex;flex-direction:column;gap:5px;margin-top:28px;font-size:13.5px}
.nav span{padding:9px 10px;border-radius:8px;color:#94a3b8}
.nav span.on{background:rgba(245,158,11,.16);color:#fbbf24;font-weight:600}
.user{margin-top:auto;display:flex;align-items:center;gap:9px;border-top:1px solid rgba(255,255,255,.09);padding-top:16px}
.user i{width:32px;height:32px;border-radius:50%;background:#f59e0b;color:#0f172a;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:11.5px}
.user b{display:block;font-size:12.5px;color:#fff}.user small{font-size:10.5px;color:#94a3b8}
.main{flex:1;padding:22px 24px;background:#f1f5f9}
.top{display:flex;justify-content:space-between;align-items:center}
.top h2{margin:0;font-size:23px;letter-spacing:-.03em;color:#0f172a}
.top small{display:block;margin-top:4px;font-size:12.5px;color:#64748b}
.add{background:#f59e0b;color:#111827;font-size:13px;font-weight:700;padding:10px 16px;border-radius:9px}
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:20px}
.stat{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:15px 17px}
.stat small{font-size:12px;color:#64748b;font-weight:600}
.stat b{display:block;font-size:27px;letter-spacing:-.04em;margin-top:5px;color:#0f172a}
.stat em{display:inline-block;margin-top:7px;font-style:normal;font-size:11px;font-weight:600;color:#15803d;background:#dcfce7;padding:3px 7px;border-radius:999px}
.stat em.warn{color:#b45309;background:#fef3c7}
.panel{background:#fff;border:1px solid #e2e8f0;border-radius:14px;margin-top:14px;overflow:hidden}
.phead{display:flex;justify-content:space-between;align-items:center;padding:15px 17px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:700;color:#0f172a}
.phead span:last-child{font-size:12px;font-weight:600;color:#2563eb}
.tr{display:grid;grid-template-columns:1.15fr 1.65fr .9fr .65fr .9fr;align-items:center;padding:10px 17px;border-bottom:1px solid #f1f5f9;font-size:12px;color:#475569}
.tr:last-child{border-bottom:none}
.tr.head{font-size:10.5px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;background:#f8fafc;padding:8px 17px}
.tr b{color:#0f172a;font-weight:600}
.badge{display:inline-block;width:fit-content;padding:3px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:#dcfce7;color:#15803d}
.badge.low{background:#fef3c7;color:#b45309}.badge.out{background:#fee2e2;color:#b91c1c}
`,
    `<div class="grid"></div>
<div class="copy">
  <div class="kicker">AUTOMOTIVE SPARE-PART SYSTEM</div>
  <h1>Otopart</h1>
  <div class="sub">Management System</div>
  <p class="line">Spare-part catalog, stock control, and transactions in one connected workflow.</p>
  <div class="chips"><span>ASP.NET Core Web API</span><span>EF Core</span><span>SQL Server</span><span>React.js</span></div>
</div>
<div class="foot">
  <div><small>ARCHITECTURE</small><b>Layered REST API</b></div>
  <div><small>PATTERN</small><b>Repository</b></div>
  <div><small>DATABASE</small><b>SQL Server</b></div>
</div>
<div class="window">
  <div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="url">app.otopart.local/dashboard</div></div>
  <div class="app">
    <aside class="side">
      <div class="logo"><b>O</b>Otopart</div>
      <div class="nav"><span class="on">Dashboard</span><span>Parts catalog</span><span>Stock</span><span>Transactions</span><span>Suppliers</span><span>Reports</span></div>
      <div class="user"><i>RH</i><span><b>Rahmat H.</b><small>Administrator</small></span></div>
    </aside>
    <main class="main">
      <div class="top"><span><h2>Stock overview</h2><small>Monitor parts and stock movement</small></span><span class="add">+ Add part</span></div>
      <div class="stats">
        <div class="stat"><small>Total parts</small><b>1,284</b><em>+24 this month</em></div>
        <div class="stat"><small>Low stock items</small><b>12</b><em class="warn">Needs restock</em></div>
        <div class="stat"><small>Stock value</small><b>Rp 482.6M</b><em>+4.8% this month</em></div>
        <div class="stat"><small>Categories</small><b>36</b><em>Active</em></div>
      </div>
      <div class="panel">
        <div class="phead"><span>Recently updated parts</span><span>View all</span></div>
        <div class="tr head"><span>Part no.</span><span>Part name</span><span>Category</span><span>Stock</span><span>Status</span></div>
        <div class="tr"><b>BP-1042</b><span>Brake Pad Front</span><span>Braking</span><b>128</b><span class="badge">In stock</span></div>
        <div class="tr"><b>OF-2210</b><span>Oil Filter</span><span>Filters</span><b>18</b><span class="badge low">Low stock</span></div>
        <div class="tr"><b>SP-3091</b><span>Spark Plug Iridium</span><span>Engine</span><b>0</b><span class="badge out">Out of stock</span></div>
        <div class="tr"><b>AC-1180</b><span>Air Filter</span><span>Filters</span><b>64</b><span class="badge">In stock</span></div>
        <div class="tr"><b>CL-4402</b><span>Clutch Lining</span><span>Transmission</span><b>9</b><span class="badge low">Low stock</span></div>
      </div>
    </main>
  </div>
</div>`,
  );
  screenshot("cover-otopart", html, 1600, 1000, "projects/otopart-management-system/cover.png");
}

function buildInventoryCover() {
  const html = htmlDoc(
    `
body{width:1600px;height:1000px;overflow:hidden;position:relative;color:#0b2b26;
  background:radial-gradient(800px 620px at 92% 4%, rgba(13,148,136,.2), transparent 60%),
             linear-gradient(135deg,#eef6f3 0%,#dcece6 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(11,43,38,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(11,43,38,.055) 1px,transparent 1px);background-size:64px 64px;mask-image:linear-gradient(90deg,#000,transparent 88%)}
.copy{position:absolute;left:84px;top:150px;width:600px}
.kicker{display:inline-flex;align-items:center;gap:14px;font:600 19px Consolas,monospace;color:#0f766e}
.kicker:before{content:"";width:36px;height:2px;background:#0f766e}
h1{font-size:112px;line-height:.94;letter-spacing:-.06em;margin:38px 0 0;font-weight:800;color:#082622}
.sub{font-size:37px;line-height:1.12;font-weight:600;color:#1d4a42;margin-top:16px;letter-spacing:-.03em}
.line{font-size:23px;line-height:1.55;color:#48665f;margin-top:28px;max-width:520px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.chips span{border:1px solid rgba(8,38,34,.12);background:rgba(255,255,255,.62);border-radius:999px;padding:9px 17px;font-size:18px;color:#123f38;font-weight:600}
.foot{position:absolute;left:84px;bottom:66px;display:flex;gap:42px}
.foot small{display:block;font:600 14px Consolas,monospace;color:#557a72;margin-bottom:5px}
.foot b{font-size:25px;font-weight:700;color:#082622}
.window{position:absolute;left:730px;top:118px;width:806px;height:800px;border-radius:26px;background:#fff;overflow:hidden;box-shadow:0 46px 100px rgba(8,38,34,.26);border:1px solid rgba(255,255,255,.8);color:#0f172a}
.chrome{height:42px;background:#f1f5f4;border-bottom:1px solid #dbe6e2;display:flex;align-items:center;gap:16px;padding:0 18px}
.dots{display:flex;gap:7px}.dots i{width:10px;height:10px;border-radius:50%;background:#f87171}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#34d399}
.url{flex:1;height:24px;border-radius:7px;background:#fff;border:1px solid #dbe6e2;display:flex;align-items:center;padding:0 12px;font-size:12px;color:#64748b}
.topbar{height:66px;background:#0f3d3a;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 24px}
.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800;letter-spacing:-.03em}
.brand b{width:28px;height:28px;border-radius:8px;background:#5eead4;color:#0f3d3a;display:grid;place-items:center;font-size:15px}
.tuser{font-size:12.5px;color:#b6d7d1}
.app{display:flex;height:692px;background:#f3f7f6}
.side{width:168px;background:#fff;border-right:1px solid #e2ebe8;padding:20px 14px;display:flex;flex-direction:column;gap:5px;font-size:13px;color:#55706b}
.side span{padding:9px 11px;border-radius:8px}
.side span.on{background:#e2f4f0;color:#0f766e;font-weight:700}
.main{flex:1;padding:22px 24px}
.main h2{margin:0;font-size:23px;letter-spacing:-.03em;color:#0f172a}
.main .sub2{font-size:12.5px;color:#6b7f7b;margin-top:4px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}
.stat{background:#fff;border:1px solid #e2ebe8;border-radius:13px;padding:13px 14px}
.stat small{font-size:10.5px;color:#6b7f7b;font-weight:600}
.stat b{display:block;font-size:24px;letter-spacing:-.04em;margin-top:5px;color:#0f172a}
.stat em{display:inline-block;margin-top:6px;font-style:normal;font-size:10px;font-weight:600;color:#0f766e}
.stat em.warn{color:#b45309}
.cols{display:grid;grid-template-columns:1.55fr 1fr;gap:12px;margin-top:14px}
.panel{background:#fff;border:1px solid #e2ebe8;border-radius:14px;overflow:hidden}
.phead{display:flex;justify-content:space-between;align-items:center;padding:13px 15px;border-bottom:1px solid #e8efed;font-size:13.5px;font-weight:700;color:#0f172a}
.phead span:last-child{font-size:11px;font-weight:600;color:#0f766e}
.tr{display:grid;grid-template-columns:1fr 1.5fr .8fr .5fr;align-items:center;padding:9px 15px;border-bottom:1px solid #f0f5f3;font-size:11.5px;color:#566b66}
.tr:last-child{border-bottom:none}.tr b{color:#0f172a;font-weight:600}
.tr.head{font-size:10px;font-weight:700;color:#93a5a1;text-transform:uppercase;letter-spacing:.05em;background:#f8fbfa;padding:8px 15px}
.pill{display:inline-block;width:fit-content;padding:3px 8px;border-radius:999px;font-size:10px;font-weight:700;background:#dcfce7;color:#15803d}
.pill.out{background:#fee2e2;color:#b91c1c}
.low{padding:14px 15px;display:flex;flex-direction:column;gap:12px}
.lowrow{display:flex;justify-content:space-between;align-items:center;gap:10px}
.lowrow b{display:block;font-size:12px;color:#0f172a}.lowrow small{font-size:10.5px;color:#7b8f8a}
.bar{width:78px;height:6px;border-radius:999px;background:#e8efed;overflow:hidden;margin-left:auto;margin-top:5px}.bar i{display:block;height:100%;border-radius:999px;background:#f59e0b}
.lowrow .count{font:700 12px Consolas,monospace;color:#b45309}
`,
    `<div class="grid"></div>
<div class="copy">
  <div class="kicker">WAREHOUSE STOCK CONTROL</div>
  <h1>Inventory</h1>
  <div class="sub">Management System</div>
  <p class="line">Item master data, stock movements, and reports backed by stored procedures.</p>
  <div class="chips"><span>.NET Framework</span><span>ASP.NET Web Forms</span><span>SQL Server</span><span>DAO Pattern</span></div>
</div>
<div class="foot">
  <div><small>DATA ACCESS</small><b>DAO Pattern</b></div>
  <div><small>DATABASE LOGIC</small><b>Stored Procedures</b></div>
  <div><small>INTERFACE</small><b>Web Forms</b></div>
</div>
<div class="window">
  <div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="url">inventory.local/dashboard</div></div>
  <div class="topbar"><div class="brand"><b>I</b>Inventory</div><div class="tuser">Admin · Warehouse 01</div></div>
  <div class="app">
    <aside class="side"><span class="on">Dashboard</span><span>Items</span><span>Stock In</span><span>Stock Out</span><span>Reports</span><span>Suppliers</span></aside>
    <main class="main">
      <h2>Dashboard</h2><div class="sub2">Stock summary for today</div>
      <div class="stats">
        <div class="stat"><small>Total items</small><b>842</b><em>Active SKUs</em></div>
        <div class="stat"><small>Stock in today</small><b>126</b><em>+18% vs yesterday</em></div>
        <div class="stat"><small>Stock out today</small><b>74</b><em>12 documents</em></div>
        <div class="stat"><small>Low stock</small><b>16</b><em class="warn">Needs reorder</em></div>
      </div>
      <div class="cols">
        <div class="panel">
          <div class="phead"><span>Recent stock movements</span><span>View all</span></div>
          <div class="tr head"><span>Document</span><span>Item</span><span>Type</span><span>Qty</span></div>
          <div class="tr"><b>IN-24086</b><span>Bearing 6204</span><span class="pill">IN</span><b>+40</b></div>
          <div class="tr"><b>OUT-24055</b><span>V-Belt A-42</span><span class="pill out">OUT</span><b>-12</b></div>
          <div class="tr"><b>IN-24085</b><span>Hydraulic Oil 1L</span><span class="pill">IN</span><b>+24</b></div>
          <div class="tr"><b>OUT-24054</b><span>Air Filter</span><span class="pill out">OUT</span><b>-6</b></div>
          <div class="tr"><b>IN-24084</b><span>Seal Kit</span><span class="pill">IN</span><b>+15</b></div>
        </div>
        <div class="panel">
          <div class="phead"><span>Low stock items</span><span>16 items</span></div>
          <div class="low">
            <div class="lowrow"><span><b>Bearing 6204</b><small>Min. 20 pcs</small></span><span><span class="count">8 left</span><div class="bar"><i style="width:40%"></i></div></span></div>
            <div class="lowrow"><span><b>V-Belt A-42</b><small>Min. 15 pcs</small></span><span><span class="count">5 left</span><div class="bar"><i style="width:33%"></i></div></span></div>
            <div class="lowrow"><span><b>Air Filter</b><small>Min. 12 pcs</small></span><span><span class="count">4 left</span><div class="bar"><i style="width:33%"></i></div></span></div>
            <div class="lowrow"><span><b>Seal Kit</b><small>Min. 10 pcs</small></span><span><span class="count">3 left</span><div class="bar"><i style="width:30%"></i></div></span></div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>`,
  );
  screenshot("cover-inventory", html, 1600, 1000, "projects/inventory-management-system/cover.png");
}

function buildAlonicaCover() {
  const html = htmlDoc(
    `
body{width:1600px;height:1000px;overflow:hidden;position:relative;color:#3b2416;
  background:radial-gradient(760px 620px at 90% 4%, rgba(217,119,6,.18), transparent 62%),
             linear-gradient(135deg,#f6eadb 0%,#ecd8bf 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(59,36,22,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(59,36,22,.055) 1px,transparent 1px);background-size:64px 64px;mask-image:linear-gradient(90deg,#000,transparent 88%)}
.ring{position:absolute;left:-130px;bottom:-190px;width:520px;height:520px;border-radius:50%;border:64px solid rgba(107,66,38,.08)}
.copy{position:absolute;left:84px;top:150px;width:600px}
.kicker{display:inline-flex;align-items:center;gap:14px;font:600 19px Consolas,monospace;color:#9a5b2c}
.kicker:before{content:"";width:36px;height:2px;background:#9a5b2c}
h1{font-family:Georgia,'Times New Roman',serif;font-size:138px;line-height:.9;letter-spacing:-.055em;margin:38px 0 0;font-weight:700;color:#3b2416;font-style:italic}
.sub{font-size:37px;line-height:1.12;font-weight:600;color:#5d3a22;margin-top:18px;letter-spacing:-.03em}
.line{font-size:23px;line-height:1.55;color:#7b5c47;margin-top:28px;max-width:510px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.chips span{border:1px solid rgba(59,36,22,.13);background:rgba(255,255,255,.56);border-radius:999px;padding:9px 17px;font-size:18px;color:#5d3a22;font-weight:600}
.foot{position:absolute;left:84px;bottom:66px;display:flex;gap:42px}
.foot small{display:block;font:600 14px Consolas,monospace;color:#8a6a54;margin-bottom:5px}
.foot b{font-size:25px;font-weight:700;color:#3b2416}
.window{position:absolute;left:734px;top:118px;width:802px;height:800px;border-radius:26px;background:#fffaf3;overflow:hidden;box-shadow:0 46px 100px rgba(59,36,22,.25);border:1px solid rgba(255,255,255,.8);color:#3b2416}
.chrome{height:42px;background:#f3e7d8;border-bottom:1px solid #e5d2ba;display:flex;align-items:center;gap:16px;padding:0 18px}
.dots{display:flex;gap:7px}.dots i{width:10px;height:10px;border-radius:50%;background:#f87171}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#34d399}
.url{flex:1;height:24px;border-radius:7px;background:#fffaf3;border:1px solid #e5d2ba;display:flex;align-items:center;padding:0 12px;font-size:12px;color:#957a66}
.topbar{height:64px;background:#3b2416;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 24px}
.brand{font-family:Georgia,serif;font-style:italic;font-size:25px;font-weight:700;letter-spacing:-.03em}
.brand span{font-family:'Segoe UI',sans-serif;font-style:normal;font-size:12px;font-weight:500;color:#d9c3ad;margin-left:12px;letter-spacing:0}
.tuser{font-size:12.5px;color:#d9c3ad}
.app{display:flex;height:694px;background:#fbf4ea}
.side{width:150px;background:#fffaf3;border-right:1px solid #eadbc8;padding:20px 13px;display:flex;flex-direction:column;gap:5px;font-size:12.5px;color:#8a6a54}
.side span{padding:9px 10px;border-radius:8px}
.side span.on{background:#f1e0cb;color:#5d3a22;font-weight:700}
.main{flex:1;padding:20px 22px;display:flex;gap:16px}
.menu{flex:1;min-width:0}
.mhead{display:flex;justify-content:space-between;align-items:center}
.mhead h2{margin:0;font-size:22px;letter-spacing:-.03em;color:#3b2416}
.cats{display:flex;gap:7px;margin-top:12px}
.cats span{padding:6px 12px;border-radius:999px;font-size:11px;font-weight:600;background:#fff;border:1px solid #eadbc8;color:#8a6a54}
.cats span.on{background:#6b4226;border-color:#6b4226;color:#fff}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.card{background:#fff;border:1px solid #eadbc8;border-radius:13px;padding:11px;text-align:left}
.thumb{height:66px;border-radius:9px;display:grid;place-items:center;font-size:31px;background:#f6eadb}
.card b{display:block;margin-top:9px;font-size:12.5px;color:#3b2416}
.card small{display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:#9a7b63}.card small em{font-style:normal;color:#9a5b2c;font-weight:700}
.ticket{width:228px;background:#fff;border:1px solid #eadbc8;border-radius:16px;padding:16px;display:flex;flex-direction:column}
.ticket h3{margin:0;font-size:17px;color:#3b2416}
.ticket .meta{font-size:11px;color:#957a66;margin-top:4px}
.divider{height:1px;background:#f0e4d5;margin:12px 0}
.item{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;line-height:1.45;margin-bottom:8px;color:#5d3a22}
.item span:first-child b{display:block;color:#3b2416;font-size:12px}
.item .price{white-space:nowrap;font-weight:600;color:#3b2416}
.total{display:flex;justify-content:space-between;font-size:12px;color:#8a6a54;margin-top:4px}
.total.big{font-size:16px;font-weight:800;color:#3b2416;margin-top:9px}
.send{margin-top:auto;background:#6b4226;color:#fff;text-align:center;border-radius:10px;padding:12px;font-size:12.5px;font-weight:700}
.queue{border-top:1px solid #f0e4d5;margin-top:12px;padding-top:10px;font-size:10.5px;color:#957a66}
`,
    `<div class="grid"></div><div class="ring"></div>
<div class="copy">
  <div class="kicker">CAFE OPERATIONS, SIMPLIFIED</div>
  <h1>Alonica</h1>
  <div class="sub">Cafe Management System</div>
  <p class="line">Menu, orders, and daily operations in one Laravel application built for the counter.</p>
  <div class="chips"><span>Laravel</span><span>PHP</span><span>MySQL</span><span>Blade</span><span>Livewire</span></div>
</div>
<div class="foot">
  <div><small>FRONTEND</small><b>Blade + Livewire</b></div>
  <div><small>DATABASE</small><b>MySQL</b></div>
  <div><small>WORKFLOW</small><b>Order to recap</b></div>
</div>
<div class="window">
  <div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="url">alonica.local/orders</div></div>
  <div class="topbar"><div class="brand">Alonica<span>Order workspace</span></div><div class="tuser">Cashier · Sari</div></div>
  <div class="app">
    <aside class="side"><span class="on">Orders</span><span>Menu</span><span>Categories</span><span>Daily recap</span><span>Settings</span></aside>
    <main class="main">
      <div class="menu">
        <div class="mhead"><h2>New order</h2><span style="font-size:11px;color:#957a66">Dine in · Table 04</span></div>
        <div class="cats"><span class="on">All</span><span>Coffee</span><span>Non-coffee</span><span>Pastry</span><span>Main</span></div>
        <div class="cards">
          <div class="card"><div class="thumb" style="background:#f3e2ce">☕</div><b>Espresso</b><small><span>12 sold</span><em>Rp 22.000</em></small></div>
          <div class="card"><div class="thumb" style="background:#e9d6bf">☕</div><b>Cafe Latte</b><small><span>18 sold</span><em>Rp 32.000</em></small></div>
          <div class="card"><div class="thumb" style="background:#f1e1cf">🥐</div><b>Croissant</b><small><span>9 sold</span><em>Rp 25.000</em></small></div>
          <div class="card"><div class="thumb" style="background:#f4e5d2">🍰</div><b>Cheesecake</b><small><span>7 sold</span><em>Rp 35.000</em></small></div>
          <div class="card"><div class="thumb" style="background:#eedcc6">🥪</div><b>Chicken Toast</b><small><span>11 sold</span><em>Rp 38.000</em></small></div>
          <div class="card"><div class="thumb" style="background:#f2e3d2">🍜</div><b>Chicken Ramen</b><small><span>6 sold</span><em>Rp 45.000</em></small></div>
        </div>
      </div>
      <div class="ticket">
        <h3>Order #A-024</h3>
        <div class="meta">Table 04 · 10:42 · Dine in</div>
        <div class="divider"></div>
        <div class="item"><span><b>Cafe Latte</b>2 × Rp 32.000</span><span class="price">64.000</span></div>
        <div class="item"><span><b>Croissant</b>1 × Rp 25.000</span><span class="price">25.000</span></div>
        <div class="item"><span><b>Chicken Toast</b>1 × Rp 38.000</span><span class="price">38.000</span></div>
        <div class="item"><span><b>Cheesecake</b>1 × Rp 35.000</span><span class="price">35.000</span></div>
        <div class="divider"></div>
        <div class="total"><span>Subtotal</span><span>Rp 162.000</span></div>
        <div class="total"><span>Tax 10%</span><span>Rp 16.200</span></div>
        <div class="total big"><span>Total</span><span>Rp 178.200</span></div>
        <div class="send">Send to kitchen →</div>
        <div class="queue">Kitchen queue: 3 orders in progress</div>
      </div>
    </main>
  </div>
</div>`,
  );
  screenshot("cover-alonica", html, 1600, 1000, "projects/alonica-cafe-management-system/cover.png");
}

function buildCateringCover() {
  const html = htmlDoc(
    `
body{width:1600px;height:1000px;overflow:hidden;position:relative;color:#123b33;
  background:radial-gradient(760px 620px at 90% 4%, rgba(249,115,22,.2), transparent 62%),
             linear-gradient(135deg,#fff4e8 0%,#ffe6cf 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(18,59,51,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(18,59,51,.055) 1px,transparent 1px);background-size:64px 64px;mask-image:linear-gradient(90deg,#000,transparent 88%)}
.blob{position:absolute;left:-150px;bottom:-220px;width:560px;height:560px;border-radius:50%;background:rgba(249,115,22,.11)}
.copy{position:absolute;left:84px;top:150px;width:610px}
.kicker{display:inline-flex;align-items:center;gap:14px;font:600 19px Consolas,monospace;color:#c2410c}
.kicker:before{content:"";width:36px;height:2px;background:#c2410c}
h1{font-size:112px;line-height:.94;letter-spacing:-.06em;margin:38px 0 0;font-weight:800;color:#123b33}
.sub{font-size:37px;line-height:1.12;font-weight:600;color:#24574c;margin-top:16px;letter-spacing:-.03em}
.line{font-size:23px;line-height:1.55;color:#56756e;margin-top:28px;max-width:520px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.chips span{border:1px solid rgba(18,59,51,.13);background:rgba(255,255,255,.64);border-radius:999px;padding:9px 17px;font-size:18px;color:#1c4a40;font-weight:600}
.foot{position:absolute;left:84px;bottom:66px;display:flex;gap:42px}
.foot small{display:block;font:600 14px Consolas,monospace;color:#64817a;margin-bottom:5px}
.foot b{font-size:25px;font-weight:700;color:#123b33}
.window{position:absolute;left:734px;top:118px;width:802px;height:800px;border-radius:26px;background:#fffdf9;overflow:hidden;box-shadow:0 46px 100px rgba(18,59,51,.26);border:1px solid rgba(255,255,255,.85);color:#123b33}
.chrome{height:42px;background:#faeee0;border-bottom:1px solid #f0dfcb;display:flex;align-items:center;gap:16px;padding:0 18px}
.dots{display:flex;gap:7px}.dots i{width:10px;height:10px;border-radius:50%;background:#f87171}.dots i:nth-child(2){background:#fbbf24}.dots i:nth-child(3){background:#34d399}
.url{flex:1;height:24px;border-radius:7px;background:#fffdf9;border:1px solid #f0dfcb;display:flex;align-items:center;padding:0 12px;font-size:12px;color:#9a8171}
.nav{height:62px;background:#fffdf9;border-bottom:1px solid #f1e3d2;display:flex;align-items:center;justify-content:space-between;padding:0 26px}
.brand{display:flex;align-items:center;gap:9px;font-size:21px;font-weight:800;letter-spacing:-.04em;color:#123b33}
.brand b{width:28px;height:28px;border-radius:9px;background:#f97316;color:#fff;display:grid;place-items:center;font-size:15px}
.links{display:flex;gap:22px;font-size:12.5px;color:#56756e;font-weight:600}.links span:first-child{color:#123b33}
.cart{background:#123b33;color:#fff;border-radius:9px;padding:9px 14px;font-size:12px;font-weight:700}
.main{padding:22px 24px;background:#fff9f1;height:694px}
.hero{display:flex;gap:20px;align-items:center;background:#fff;border:1px solid #f2e2d0;border-radius:16px;padding:20px 22px}
.hero span.tag{display:inline-block;background:#ffedd5;color:#c2410c;font-size:10.5px;font-weight:700;padding:4px 9px;border-radius:999px}
.hero h2{margin:8px 0 0;font-size:25px;line-height:1.12;letter-spacing:-.04em;color:#123b33}
.hero p{margin:7px 0 0;font-size:12px;line-height:1.5;color:#6c857f;max-width:310px}
.hero .plate{width:128px;height:128px;border-radius:50%;flex-shrink:0;margin-left:auto;display:grid;place-items:center;font-size:58px;background:radial-gradient(circle at 35% 30%,#fff,#ffe1c2);box-shadow:inset 0 0 0 12px #fff,inset 0 0 0 13px #f3d8bd}
.sect{display:flex;justify-content:space-between;align-items:center;margin-top:18px}
.sect h3{margin:0;font-size:17px;letter-spacing:-.03em;color:#123b33}.sect span{font-size:11px;color:#c2410c;font-weight:600}
.pkgs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.pkg{background:#fff;border:1px solid #f2e2d0;border-radius:15px;overflow:hidden}
.pkg .pic{height:96px;display:grid;place-items:center;font-size:44px}
.pkg .body{padding:12px 13px 14px}
.pkg small{font-size:10px;font-weight:700;color:#c2410c}
.pkg h4{margin:4px 0 0;font-size:15px;letter-spacing:-.02em;color:#123b33}
.pkg p{margin:5px 0 0;font-size:10.5px;line-height:1.45;color:#738a84}
.pkg .row{display:flex;align-items:center;justify-content:space-between;margin-top:10px}
.pkg b{font-size:14px;color:#123b33}.pkg b i{font-style:normal;font-size:10px;color:#738a84;font-weight:500}
.pkg .add{background:#f97316;color:#fff;font-size:10px;font-weight:700;border-radius:7px;padding:6px 9px}
.trust{display:flex;gap:18px;margin-top:14px;font-size:10.5px;color:#738a84}
.trust b{color:#123b33}
`,
    `<div class="grid"></div><div class="blob"></div>
<div class="copy">
  <div class="kicker">ONLINE CATERING ORDERING</div>
  <h1>Catering</h1>
  <div class="sub">Online Ordering Platform</div>
  <p class="line">Browse packages, check out, and pay online through Midtrans in one Laravel application.</p>
  <div class="chips"><span>Laravel</span><span>PHP</span><span>MySQL</span><span>Tailwind CSS</span><span>Midtrans</span></div>
</div>
<div class="foot">
  <div><small>PAYMENT</small><b>Midtrans</b></div>
  <div><small>FRONTEND</small><b>Blade + Tailwind</b></div>
  <div><small>ORDERS</small><b>Checked server-side</b></div>
</div>
<div class="window">
  <div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="url">katering.local/packages</div></div>
  <div class="nav"><div class="brand"><b>S</b>Sajian</div><div class="links"><span>Packages</span><span>How it works</span><span>About</span><span>Contact</span></div><div class="cart">Cart · 2</div></div>
  <div class="main">
    <div class="hero">
      <div><span class="tag">CATERING PACKAGES</span><h2>Catering for meetings,<br>events, and gatherings.</h2><p>Order for your team or celebration. Choose a package, set the delivery date, and pay securely online.</p></div>
      <div class="plate">🍛</div>
    </div>
    <div class="sect"><h3>Popular packages</h3><span>View all packages →</span></div>
    <div class="pkgs">
      <div class="pkg"><div class="pic" style="background:#ffe9d4">🍱</div><div class="body"><small>LUNCH BOX</small><h4>Nusantara Box</h4><p>Steamed rice, ayam bakar, vegetables, sambal, and fruit.</p><div class="row"><b>Rp 45.000 <i>/ pax</i></b><span class="add">Add</span></div></div></div>
      <div class="pkg"><div class="pic" style="background:#e3f2ee">🥗</div><div class="body"><small>MEETING</small><h4>Meeting Package</h4><p>Rice, grilled chicken, fresh salad, snack box, and mineral water.</p><div class="row"><b>Rp 65.000 <i>/ pax</i></b><span class="add">Add</span></div></div></div>
      <div class="pkg"><div class="pic" style="background:#fff0d9">🍢</div><div class="body"><small>CELEBRATION</small><h4>Celebration Table</h4><p>Satay, nasi kuning, vegetables, dessert tray, and iced tea.</p><div class="row"><b>Rp 95.000 <i>/ pax</i></b><span class="add">Add</span></div></div></div>
    </div>
    <div class="trust"><span><b>✓</b> Midtrans secure payment</span><span><b>✓</b> Minimum 10 pax</span><span><b>✓</b> Order 2 days ahead</span></div>
  </div>
</div>`,
  );
  screenshot("cover-catering", html, 1600, 1000, "projects/online-catering-platform/cover.png");
}

/* -------------------------------------------------------------------------- */
/* OG image                                                                   */
/* -------------------------------------------------------------------------- */

function buildOgImage() {
  const html = htmlDoc(
    `
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#fff;
  background:radial-gradient(700px 520px at 88% 8%, rgba(37,99,235,.34), transparent 62%),
             linear-gradient(135deg,#07111f 0%,#0b1a30 60%,#10233d 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse at center,#000 35%,transparent 88%)}
.copy{position:absolute;left:72px;top:72px;width:730px}
.kicker{display:inline-flex;align-items:center;gap:12px;font:600 18px Consolas,monospace;color:#93c5fd}
.kicker:before{content:"";width:32px;height:2px;background:#93c5fd}
h1{font-size:92px;line-height:.98;letter-spacing:-.055em;margin:26px 0 0;font-weight:800}
.serif{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;font-size:38px;line-height:1.2;color:#bfdbfe;margin-top:18px;letter-spacing:-.015em}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.chips span{border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.07);border-radius:999px;padding:9px 16px;font-size:17px;color:#e2e8f0;font-weight:500}
.card{position:absolute;right:72px;top:114px;width:286px;border-radius:26px;border:1px solid rgba(255,255,255,.14);background:rgba(10,23,41,.9);box-shadow:0 40px 90px rgba(0,0,0,.55);padding:26px}
.mono{display:flex;align-items:center;justify-content:space-between;height:92px;border-radius:20px;background:linear-gradient(135deg,#2563eb,#1d4ed8);padding:0 26px;font-weight:800;font-size:44px;letter-spacing:-.06em}
.mono span{color:#bfdbfe;font-size:30px}
.card p{margin:20px 0 0;font-size:22px;font-weight:700;letter-spacing:-.02em}
.card small{display:block;margin-top:6px;font-size:15px;color:#94a3b8;line-height:1.5}
.bar{display:flex;gap:8px;margin-top:22px}.bar i{height:8px;border-radius:999px;background:#2563eb;flex:1}.bar i:nth-child(2){background:#60a5fa;flex:.6}.bar i:nth-child(3){background:#1e3a8a;flex:.35}
.foot{position:absolute;left:72px;bottom:48px;display:flex;gap:34px;font-size:16px;color:#94a3b8}
.foot b{color:#fff;font-weight:600}
`,
    `<div class="grid"></div>
<div class="copy">
  <div class="kicker">SOFTWARE DEVELOPER · BACKEND-FOCUSED</div>
  <h1>Rahmat Hidayat</h1>
  <div class="serif">Building software solutions with modern technologies.</div>
  <div class="chips"><span>C#</span><span>ASP.NET Core</span><span>SQL Server</span><span>React.js</span><span>Laravel</span></div>
</div>
<div class="card">
  <div class="mono">RH<span>&lt;/&gt;</span></div>
  <p>Junior .NET · Backend · Full-Stack</p>
  <small>Open to opportunities.<br>Portfolio: projects, case studies, and contact.</small>
  <div class="bar"><i></i><i></i><i></i></div>
</div>
<div class="foot"><span><b>4</b> end-to-end projects</span><span><b>S.Kom.</b> Informatics Engineering</span><span><b>Indonesia</b></span></div>`,
  );
  screenshot("og-image", html, 1200, 630, "images/og.png");
}

console.log("Generating profile portrait, project covers, and OG image...");
buildPortrait();
buildOtopartCover();
buildInventoryCover();
buildAlonicaCover();
buildCateringCover();
buildOgImage();

/* Screenshots and CV are added below. */
const SCREENSHOTS_ENABLED = process.env.ASSETS_ONLY === "covers";
if (!SCREENSHOTS_ENABLED) {
  const { buildScreenshots, buildCv } = await import("./generate-assets-part2.mjs");
  buildScreenshots({ screenshot });
  buildCv({ printPdf });
}
console.log("All assets generated.");
