import { frame, ico } from "./lib.mjs";

const shellCss = `
.app{height:100%;display:flex;flex-direction:column;background:#fff9f1;color:#123b33}
.nav{height:60px;flex:0 0 60px;background:#fffdf9;border-bottom:1px solid #f1e3d2;display:flex;align-items:center;justify-content:space-between;padding:0 28px}
.brand{display:flex;align-items:center;gap:9px;font-size:21px;font-weight:800;letter-spacing:-.04em;color:#123b33}
.brand b{width:30px;height:30px;border-radius:9px;background:#f97316;color:#fff;display:grid;place-items:center;font-size:16px}
.links{display:flex;gap:26px;font-size:12.5px;font-weight:600;color:#56756e}
.links span{position:relative}
.links span.on{color:#123b33}
.links span.on:after{content:"";position:absolute;left:0;right:0;bottom:-7px;height:2px;border-radius:2px;background:#f97316}
.navright{display:flex;align-items:center;gap:14px;font-size:12.5px;font-weight:600;color:#56756e}
.cart{display:inline-flex;align-items:center;gap:7px;background:#123b33;color:#fff;border-radius:9px;padding:9px 14px;font-size:12px;font-weight:700}
.cart .ico{width:15px;height:15px}
`;

const storefrontCss = `${shellCss}
.page{flex:1;min-height:0;padding:16px 24px;background:#fff9f1;overflow:hidden}
.hero{position:relative;height:282px;border-radius:22px;background:linear-gradient(110deg,#ffe7cf 0%,#fff2e3 58%,#ffeeda 100%);display:flex;align-items:center;padding:0 36px;overflow:hidden}
.hero:before{content:"";position:absolute;right:-60px;top:-90px;width:340px;height:340px;border-radius:50%;background:rgba(249,115,22,.12)}
.hero:after{content:"";position:absolute;left:54%;bottom:-130px;width:250px;height:250px;border-radius:50%;border:28px solid rgba(18,59,51,.045)}
.hcopy{position:relative;z-index:2;max-width:660px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#c2410c;background:#fff;border:1px solid #f4d8bf;padding:5px 10px;border-radius:999px}
h1{margin:13px 0 0;font-size:39px;line-height:1.05;letter-spacing:-.045em;font-weight:800;color:#123b33}
h1 em{font-style:normal;color:#c2410c}
.hcopy p{margin:11px 0 0;font-size:13.5px;line-height:1.6;color:#56756e;max-width:480px}
.hbtns{display:flex;gap:9px;margin-top:16px}
.hbtn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 18px;border-radius:10px;background:#f97316;color:#fff;font-size:12.5px;font-weight:700;box-shadow:0 10px 22px rgba(249,115,22,.22)}
.hbtn.ghost{background:#fff;color:#123b33;border:1px solid #f1dcc6;box-shadow:none}
.hbtn .ico{width:15px;height:15px}
.visual{position:absolute;right:84px;top:50%;transform:translateY(-50%);z-index:2}
.plate{width:172px;height:172px;border-radius:50%;display:grid;place-items:center;font-size:76px;background:radial-gradient(circle at 35% 30%,#fff,#ffe3c8);box-shadow:inset 0 0 0 14px #fffaf3,inset 0 0 0 15px #f3d8bd,0 26px 46px rgba(194,65,12,.16)}
.chip{position:absolute;display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #f2e2d0;border-radius:999px;padding:8px 12px;font-size:11px;font-weight:700;color:#123b33;box-shadow:0 10px 24px rgba(18,59,51,.1);white-space:nowrap}
.chip .ico{width:13px;height:13px;color:#f97316}
.chip.c1{left:-104px;top:6px}
.chip.c2{right:-72px;bottom:2px}
.sect{display:flex;align-items:center;justify-content:space-between;margin-top:16px}
.sect h2{margin:0;font-size:21px;font-weight:800;letter-spacing:-.035em;color:#123b33}
.filters{display:flex;gap:6px}
.filters span{padding:8px 13px;border-radius:999px;border:1px solid #f1e2d1;background:#fff;font-size:11px;font-weight:700;color:#6c857f}
.filters span.on{background:#123b33;border-color:#123b33;color:#fff}
.pkgs{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin-top:11px}
.pkg{background:#fff;border:1px solid #f2e2d0;border-radius:16px;overflow:hidden;position:relative}
.pkg .pic{height:132px;display:grid;place-items:center;font-size:56px;position:relative}
.pkg .pic b{position:absolute;left:11px;top:11px;font-size:9px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#c2410c;background:rgba(255,255,255,.92);padding:4px 9px;border-radius:999px}
.pkg .body{padding:13px 15px 15px}
.pkg small{font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#c2410c}
.pkg h3{margin:4px 0 0;font-size:16px;font-weight:800;letter-spacing:-.025em;color:#123b33}
.pkg p{margin:5px 0 0;font-size:11px;line-height:1.5;color:#738a84;height:33px;overflow:hidden}
.pkg .row{display:flex;align-items:center;justify-content:space-between;margin-top:11px}
.pkg .price{font-size:15.5px;font-weight:800;color:#123b33}
.pkg .price i{font-style:normal;font-size:10px;color:#8aa09a;font-weight:600}
.pkg .add{background:#f97316;color:#fff;font-size:11px;font-weight:800;border-radius:8px;padding:7px 11px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:14px}
.step{display:flex;align-items:center;gap:11px;background:#fff;border:1px solid #f2e2d0;border-radius:13px;padding:11px 14px}
.step b{width:28px;height:28px;border-radius:50%;background:#ffedd5;color:#c2410c;display:grid;place-items:center;font-size:11.5px;font-weight:800;flex-shrink:0}
.step strong{display:block;font-size:12px;font-weight:800;color:#123b33}
.step small{display:block;font-size:10.5px;color:#7e958f;margin-top:2px}
`;

const checkoutCss = `${shellCss}
.page{flex:1;min-height:0;background:#fff9f1;overflow:hidden}
.wrap{max-width:1180px;margin:0 auto;padding:18px 24px 0}
.navright .securetag{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#3f7a52}
.navright .securetag .ico{width:14px;height:14px}
.chead{display:flex;align-items:flex-end;justify-content:space-between}
.back{font-size:11.5px;font-weight:600;color:#8a7c70;margin-bottom:4px;display:block}
.chead h1{margin:0;font-size:26px;font-weight:800;letter-spacing:-.04em;color:#123b33}
.steps{display:flex;align-items:center;gap:8px}
.cstep{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:700;color:#9aa8a3}
.cstep b{width:22px;height:22px;border-radius:50%;border:1px solid #e3d3c1;background:#fff;display:grid;place-items:center;font-size:10.5px;color:#9aa8a3}
.cstep.done{color:#3f7a52}.cstep.done b{background:#dcfce7;border-color:#bbf7d0;color:#15803d}
.cstep.on{color:#123b33}.cstep.on b{background:#f97316;border-color:#f97316;color:#fff}
.cline{width:30px;height:1px;background:#e8d8c6}
.cols{display:grid;grid-template-columns:1.42fr 1fr;gap:16px;margin-top:14px;align-items:start}
.stack{display:flex;flex-direction:column;gap:12px}
.card{background:#fff;border:1px solid #f2e2d0;border-radius:16px;padding:17px 19px}
.card h2{margin:0;font-size:15.5px;font-weight:800;letter-spacing:-.025em;color:#123b33}
.card .csub{font-size:11px;color:#8aa09a;margin-top:3px}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px 10px;margin-top:12px}
label{display:block;font-size:10px;font-weight:700;color:#56756e;margin-bottom:3px}
.inp{height:38px;border-radius:9px;border:1px solid #e7d8c7;background:#fffdfb;display:flex;align-items:center;justify-content:space-between;padding:0 11px;font-size:11.5px;font-weight:500;color:#123b33}
.inp.ph{color:#a99c90;font-weight:400}
.inp .caret{font-size:9px;color:#b09a88}
.inp .ico{width:14px;height:14px;color:#c0a48d}
.inp.area{height:56px;align-items:flex-start;padding-top:9px;line-height:1.5}
.full{grid-column:1 / -1}
.payhead{display:flex;align-items:center;justify-content:space-between}
.midtrans{display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:700;color:#1e40af;background:#eff6ff;border:1px solid #dbeafe;padding:4px 9px;border-radius:999px}
.paygrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:11px}
.pay{display:flex;align-items:center;gap:9px;border:1px solid #eadccc;border-radius:11px;padding:10px 11px;background:#fffdfb}
.pay.on{border-color:#f97316;background:#fff8f1;box-shadow:0 0 0 2px rgba(249,115,22,.14)}
.pay .pico{width:32px;height:32px;border-radius:9px;background:#fdf0e2;display:grid;place-items:center;font-size:15px;flex-shrink:0}
.pay b{display:block;font-size:11.5px;font-weight:800;color:#123b33}
.pay small{display:block;font-size:9.5px;color:#8aa09a;margin-top:1px}
.pay .radio{margin-left:auto;width:15px;height:15px;border-radius:50%;border:2px solid #dbc9b5;flex-shrink:0}
.pay.on .radio{border:4.5px solid #f97316}
.secure{display:flex;align-items:center;gap:7px;font-size:10.5px;color:#7e958f;margin-top:10px}
.secure .ico{width:13px;height:13px;color:#3f7a52}
.summary{padding:17px 19px 19px}
.shead{display:flex;align-items:center;justify-content:space-between}
.sbadge{font-size:9.5px;font-weight:700;color:#b45309;background:#fef3c7;padding:4px 8px;border-radius:999px}
.oref{font-family:Consolas,monospace;font-size:10.5px;color:#9a8b7e;margin-top:5px}
.sitems{margin-top:11px;border-top:1px dashed #eddfcd;padding-top:11px;display:flex;flex-direction:column;gap:10px}
.sitem{display:flex;align-items:center;gap:10px}
.sthumb{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:20px;flex-shrink:0}
.sitem b{display:block;font-size:12px;font-weight:800;color:#123b33}
.sitem small{display:block;font-size:10px;color:#8aa09a;margin-top:1px}
.sitem .amt{margin-left:auto;font-size:12px;font-weight:800;color:#123b33;white-space:nowrap}
.trows{margin-top:12px;border-top:1px dashed #eddfcd;padding-top:10px}
.trow{display:flex;justify-content:space-between;font-size:11.5px;color:#56756e;margin-bottom:5px}
.trow.total{margin:9px 0 0;padding-top:10px;border-top:1px solid #f1e3d2;font-size:19px;font-weight:800;color:#123b33;align-items:baseline}
.trow.total small{font-size:10px;font-weight:600;color:#9a8b7e}
.promo{display:flex;gap:7px;margin-top:12px}
.promo .inp{flex:1;color:#a99c90;font-weight:400}
.promo .apply{display:inline-flex;align-items:center;padding:0 13px;border-radius:9px;border:1px solid #e7d8c7;background:#fffaf4;font-size:11px;font-weight:700;color:#56756e}
.paybtn{margin-top:12px;height:46px;border-radius:11px;background:#f97316;color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:800;box-shadow:0 10px 22px rgba(249,115,22,.26)}
.paybtn .ico{width:15px;height:15px}
.paynote{display:flex;align-items:flex-start;gap:6px;font-size:10px;line-height:1.5;color:#8aa09a;margin-top:10px}
.paynote .ico{width:12px;height:12px;color:#3f7a52;margin-top:2px;flex-shrink:0}
.badges{display:flex;gap:6px;justify-content:center;margin-top:11px}
.badges span{font-size:9.5px;font-weight:700;color:#56756e;border:1px solid #f0e2d1;background:#fffaf4;padding:4px 8px;border-radius:7px}
`;

const storefrontBody = `
<div class="app">
  <header class="nav">
    <div class="brand"><b>S</b>Sajian</div>
    <nav class="links"><span>Home</span><span class="on">Packages</span><span>How it works</span><span>About</span><span>Contact</span></nav>
    <div class="navright"><span>Sign in</span><span class="cart">${ico("cart")} Cart · 2</span></div>
  </header>

  <main class="page">
    <section class="hero">
      <div class="hcopy">
        <span class="eyebrow">Catering packages</span>
        <h1>Catering for meetings, events, and <em>celebrations.</em></h1>
        <p>Order for your team or your next gathering. Choose a package, set the delivery date, and pay securely online — we handle the rest.</p>
        <div class="hbtns">
          <span class="hbtn">Browse packages ${ico("arrow")}</span>
          <span class="hbtn ghost">How it works</span>
        </div>
      </div>
      <div class="visual">
        <div class="plate">🍛</div>
        <span class="chip c1">${ico("check")} Min. 10 pax</span>
        <span class="chip c2">${ico("lock")} Midtrans secured</span>
      </div>
    </section>

    <div class="sect">
      <h2>Popular packages</h2>
      <div class="filters"><span class="on">All packages</span><span>Lunch box</span><span>Meeting</span><span>Celebration</span><span>Snack box</span></div>
    </div>

    <div class="pkgs">
      <article class="pkg">
        <div class="pic" style="background:#ffe9d4">🍱<b>Best seller</b></div>
        <div class="body"><small>Lunch box</small><h3>Nusantara Box</h3><p>Steamed rice, ayam bakar, vegetables, sambal, and fresh fruit.</p><div class="row"><span class="price">Rp 45.000 <i>/ pax</i></span><span class="add">+ Add</span></div></div>
      </article>
      <article class="pkg">
        <div class="pic" style="background:#e3f2ee">🥗</div>
        <div class="body"><small>Meeting</small><h3>Meeting Package</h3><p>Rice, grilled chicken, fresh salad, snack box, and mineral water.</p><div class="row"><span class="price">Rp 65.000 <i>/ pax</i></span><span class="add">+ Add</span></div></div>
      </article>
      <article class="pkg">
        <div class="pic" style="background:#fff0d9">🍢</div>
        <div class="body"><small>Celebration</small><h3>Celebration Table</h3><p>Satay, nasi kuning, vegetables, dessert tray, and iced tea.</p><div class="row"><span class="price">Rp 95.000 <i>/ pax</i></span><span class="add">+ Add</span></div></div>
      </article>
      <article class="pkg">
        <div class="pic" style="background:#eaf2ff">🧁</div>
        <div class="body"><small>Snack box</small><h3>Coffee Break Box</h3><p>Pastry selection, fruit cup, bottled water, and brewed coffee.</p><div class="row"><span class="price">Rp 35.000 <i>/ pax</i></span><span class="add">+ Add</span></div></div>
      </article>
    </div>

    <div class="steps">
      <div class="step"><b>1</b><span><strong>Choose your packages</strong><small>Pick a menu and set the portion count</small></span></div>
      <div class="step"><b>2</b><span><strong>Set delivery details</strong><small>Date, time, and delivery address</small></span></div>
      <div class="step"><b>3</b><span><strong>Pay securely with Midtrans</strong><small>QRIS, virtual account, or e-wallet</small></span></div>
    </div>
  </main>
</div>
`;

const checkoutBody = `
<div class="app">
  <header class="nav">
    <div class="brand"><b>S</b>Sajian</div>
    <nav class="links"><span>Home</span><span class="on">Packages</span><span>How it works</span><span>About</span><span>Contact</span></nav>
    <div class="navright"><span class="securetag">${ico("lock")} Secure checkout</span><span class="cart">${ico("cart")} Cart · 2</span></div>
  </header>

  <main class="page">
    <div class="wrap">
      <div class="chead">
        <div><span class="back">← Back to cart</span><h1>Checkout</h1></div>
        <div class="steps">
          <span class="cstep done"><b>✓</b> Cart</span><span class="cline"></span>
          <span class="cstep on"><b>2</b> Delivery &amp; payment</span><span class="cline"></span>
          <span class="cstep"><b>3</b> Confirmation</span>
        </div>
      </div>

      <div class="cols">
        <div class="stack">
          <section class="card">
            <h2>Delivery details</h2>
            <p class="csub">Where should we deliver the order?</p>
            <div class="fgrid">
              <div><label>Full name</label><div class="inp">Dina Pratiwi</div></div>
              <div><label>WhatsApp number</label><div class="inp">0812-0000-0000</div></div>
              <div><label>Email</label><div class="inp">dina@company.co.id</div></div>
              <div><label>Delivery date</label><div class="inp">26 Jun 2025 ${ico("calendar")}</div></div>
              <div><label>Delivery time</label><div class="inp">11:30 WITA <span class="caret">▼</span></div></div>
              <div><label>Portions</label><div class="inp">40 pax</div></div>
              <div class="full"><label>Delivery address</label><div class="inp">Jl. Ahmad Yani No. 12, Makassar, Sulawesi Selatan</div></div>
              <div class="full"><label>Order notes</label><div class="inp area">Please label the boxes per division and include serving spoons.</div></div>
            </div>
          </section>

          <section class="card">
            <div class="payhead">
              <div><h2>Payment method</h2><p class="csub">Choose how you want to pay. All options are processed by Midtrans.</p></div>
              <span class="midtrans">${ico("lock")} Midtrans</span>
            </div>
            <div class="paygrid">
              <div class="pay on"><span class="pico">📱</span><span><b>QRIS</b><small>Scan with any e-wallet or mobile banking</small></span><span class="radio"></span></div>
              <div class="pay"><span class="pico">🏦</span><span><b>Virtual Account</b><small>BCA, Mandiri, BNI, or BRI</small></span><span class="radio"></span></div>
              <div class="pay"><span class="pico">👛</span><span><b>GoPay</b><small>Pay from your GoPay balance</small></span><span class="radio"></span></div>
              <div class="pay"><span class="pico">💳</span><span><b>Credit Card</b><small>Visa, Mastercard, or JCB</small></span><span class="radio"></span></div>
            </div>
            <div class="secure">${ico("lock")} Payment confirmation is sent by Midtrans to the server, so the order status updates even if you close this page.</div>
          </section>
        </div>

        <aside class="card summary">
          <div class="shead"><h2>Order summary</h2><span class="sbadge">Awaiting payment</span></div>
          <div class="oref">Order #KTG-24086 · Delivery 26 Jun, 11:30 WITA</div>

          <div class="sitems">
            <div class="sitem"><span class="sthumb" style="background:#ffe9d4">🍱</span><span><b>Nusantara Box</b><small>20 pax × Rp 45.000</small></span><span class="amt">Rp 900.000</span></div>
            <div class="sitem"><span class="sthumb" style="background:#eaf2ff">🧁</span><span><b>Coffee Break Box</b><small>20 pax × Rp 35.000</small></span><span class="amt">Rp 700.000</span></div>
          </div>

          <div class="trows">
            <div class="trow"><span>Subtotal · 40 pax</span><span>Rp 1.600.000</span></div>
            <div class="trow"><span>Delivery</span><span>Rp 50.000</span></div>
            <div class="trow"><span>Admin fee</span><span>Rp 0</span></div>
            <div class="trow total"><span>Total <small>· incl. tax</small></span><span>Rp 1.650.000</span></div>
          </div>

          <div class="promo"><div class="inp">Promo code</div><span class="apply">Apply</span></div>
          <div class="paybtn">${ico("lock")} Pay with Midtrans →</div>
          <div class="paynote">${ico("lock")}<span>Totals are recalculated on the server before payment. You will be redirected to Midtrans and returned here after paying.</span></div>
          <div class="badges"><span>QRIS</span><span>BCA VA</span><span>GoPay</span><span>Visa / Mastercard</span></div>
        </aside>
      </div>
    </div>
  </main>
</div>
`;

export function buildCateringScreenshots(screenshot) {
  screenshot(
    "shot-catering-storefront",
    frame({ url: "sajian.local/packages", css: storefrontCss, body: storefrontBody }),
    1440,
    900,
    "projects/online-catering-platform/storefront.png",
  );
  screenshot(
    "shot-catering-checkout",
    frame({ url: "sajian.local/checkout", css: checkoutCss, body: checkoutBody }),
    1440,
    900,
    "projects/online-catering-platform/checkout.png",
  );
}
