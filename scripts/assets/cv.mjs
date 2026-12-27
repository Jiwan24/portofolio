const cvHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Rahmat Hidayat — Curriculum Vitae</title>
<style>
  @page{size:A4;margin:11mm 13mm}
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{font-family:'Segoe UI',Arial,Helvetica,sans-serif;color:#1e293b;font-size:9.8pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5px solid #1d4ed8;padding-bottom:10px}
  .name{font-size:28pt;font-weight:800;letter-spacing:-.035em;line-height:1;color:#07111f;margin:0}
  .role{font-size:10.5pt;font-weight:700;color:#1d4ed8;margin-top:5px}
  .contact{text-align:right;font-size:8.8pt;color:#475569;line-height:1.7}
  .contact b{color:#0f172a;font-weight:600}
  .summary{margin-top:11px;font-size:9.9pt;line-height:1.55;color:#334155}
  h2{margin:14px 0 6px;font-size:8.2pt;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#1d4ed8;display:flex;align-items:center;gap:8px}
  h2:after{content:"";flex:1;height:1px;background:#dbe3ef}
  .skills{display:grid;grid-template-columns:1fr 1fr;gap:5px 20px}
  .skill{display:flex;gap:6px;align-items:baseline}
  .skill b{font-size:8.9pt;color:#07111f;font-weight:700;flex:0 0 86px}
  .skill span{font-size:8.9pt;color:#475569}
  .proj{margin-bottom:10px;break-inside:avoid}
  .phead{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .phead b{font-size:10.3pt;font-weight:800;color:#07111f;letter-spacing:-.01em}
  .phead span{font-size:8.2pt;color:#64748b;font-weight:600;white-space:nowrap}
  .stack{font-size:8.4pt;color:#1d4ed8;font-weight:600;margin-top:1px}
  .proj ul{margin:4px 0 0;padding-left:14px}
  .proj li{font-size:9.4pt;color:#334155;margin-bottom:2.5px;line-height:1.45}
  .edu{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .edu b{font-size:10pt;font-weight:800;color:#07111f}
  .edu span{font-size:8.4pt;color:#64748b;font-weight:600}
  .edu-sub{font-size:9.2pt;color:#475569;margin-top:1px}
  .course{font-size:8.5pt;color:#64748b;margin-top:4px}
  .avail{margin-top:13px;background:#f1f5f9;border-left:3px solid #1d4ed8;padding:8px 11px;font-size:9pt;color:#334155}
  .avail b{color:#07111f}
  .foot{margin-top:8px;font-size:7.8pt;color:#94a3b8}
</style></head>
<body>
  <header class="header">
    <div>
      <h1 class="name">Rahmat Hidayat</h1>
      <div class="role">Software Developer · Backend-focused (.NET)</div>
    </div>
    <div class="contact">
      <b>hello@rahmathidayat.example</b><br>
      Indonesia · Open to remote and on-site<br>
      github.com · linkedin.com
    </div>
  </header>

  <p class="summary">Software Developer focused on backend development with C#, ASP.NET Core, and SQL Server, with full-stack experience in Laravel, React.js, and Next.js. Builds REST APIs, designs relational databases, and delivers complete web applications from data model to interface. Seeking a Junior .NET Developer, Backend Developer, or Full-Stack Developer role.</p>

  <h2>Technical skills</h2>
  <div class="skills">
    <div class="skill"><b>Backend</b><span>C#, ASP.NET Core, .NET Framework, Entity Framework Core, LINQ, RESTful API</span></div>
    <div class="skill"><b>Frontend</b><span>Next.js, React.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS</span></div>
    <div class="skill"><b>Database</b><span>Microsoft SQL Server, MySQL, SQL, Stored Procedures, Database Design</span></div>
    <div class="skill"><b>Tools</b><span>Git, GitHub, Postman, Visual Studio, VS Code</span></div>
  </div>

  <h2>Selected projects</h2>

  <article class="proj">
    <div class="phead"><b>Otopart Management System</b><span>Backend &amp; API Developer</span></div>
    <div class="stack">ASP.NET Core Web API · C# · SQL Server · Entity Framework Core · Repository Pattern · React.js</div>
    <ul>
      <li>Designed the relational schema for spare parts, categories, suppliers, and stock transactions, then exposed RESTful endpoints with ASP.NET Core.</li>
      <li>Implemented data access with Entity Framework Core and the Repository Pattern, mapping entities to dedicated request and response models.</li>
      <li>Saved stock movement records and matching quantity updates in one unit of work, and connected a React.js interface to the API.</li>
    </ul>
  </article>

  <article class="proj">
    <div class="phead"><b>Inventory Management System</b><span>Software Developer</span></div>
    <div class="stack">.NET Framework · C# · ASP.NET Web Forms · SQL Server · DAO Pattern · Stored Procedures</div>
    <ul>
      <li>Built Web Forms pages for item master data, stock-in and stock-out receipts, and stock reports with server-side validation.</li>
      <li>Wrote SQL Server stored procedures for CRUD operations, atomic stock updates, and reporting queries, using parameterized commands.</li>
      <li>Organized data access behind dedicated DAO classes so page code-behind stays focused on input and presentation.</li>
    </ul>
  </article>

  <article class="proj">
    <div class="phead"><b>Alonica Cafe Management System</b><span>Full-Stack Developer</span></div>
    <div class="stack">Laravel · PHP · MySQL · Blade · Livewire</div>
    <ul>
      <li>Designed Eloquent models, migrations, and relationships for menu categories, items, orders, and order items.</li>
      <li>Built the order workspace and menu management screens with Blade components and Livewire-powered filtering and totals.</li>
      <li>Wrapped order header and item creation in database transactions and validated menu availability before saving.</li>
    </ul>
  </article>

  <article class="proj">
    <div class="phead"><b>Online Catering Platform</b><span>Full-Stack Developer</span></div>
    <div class="stack">Laravel · PHP · MySQL · Tailwind CSS · Midtrans</div>
    <ul>
      <li>Built the package catalog, cart, and checkout flow in Laravel and Blade, with responsive layouts using Tailwind CSS.</li>
      <li>Integrated Midtrans for payment creation and used server notifications as the source of truth for order status updates.</li>
      <li>Recalculated line totals and grand totals on the server from database prices before creating each payment transaction.</li>
    </ul>
  </article>

  <h2>Education</h2>
  <div class="edu"><b>Universitas Dipa Makassar</b><span>2021 — 2025</span></div>
  <div class="edu-sub">Sarjana Komputer (S.Kom.) · Teknik Informatika (Informatics Engineering) · Makassar, Indonesia</div>
  <div class="course">Relevant coursework: Database Systems, Web Programming, Software Engineering, Object-Oriented Programming, Data Structures &amp; Algorithms</div>

  <div class="avail"><b>Availability:</b> Open to Junior .NET Developer, Backend Developer, and Full-Stack Developer opportunities in Indonesia, remote or on-site.</div>
</body></html>`;

export function buildCv({ printPdf }) {
  printPdf("cv", cvHtml, "cv/Rahmat-Hidayat-CV.pdf");
}
