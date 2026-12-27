const BASE = `
*{box-sizing:border-box}
html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden}
body{font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.ico{width:20px;height:20px;display:inline-block;vertical-align:middle;flex-shrink:0}
`;

const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  layers:
    '<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
  swap: '<path d="M7 4v14"/><path d="M3 8l4-4 4 4"/><path d="M17 20V6"/><path d="M13 16l4 4 4-4"/>',
  truck:
    '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  trash:
    '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
};

export const ico = (name, cls = "") =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]}</svg>`;

export const page = (css, body) =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}${css}</style></head><body>${body}</body></html>`;

export function frame({ url, body, css = "", dark = false }) {
  const c = dark
    ? {
        bar: "#0b1526",
        border: "#1b2b45",
        urlBg: "#111f36",
        urlColor: "#7f97ba",
        urlText: "#cbd5e1",
      }
    : {
        bar: "#e8edf4",
        border: "#d5deea",
        urlBg: "#ffffff",
        urlColor: "#7b8aa0",
        urlText: "#334155",
      };

  return page(
    `
    .browser{width:1440px;height:900px;display:flex;flex-direction:column;background:${dark ? "#081120" : "#f1f5f9"}}
    .chrome{height:44px;flex:0 0 44px;background:${c.bar};border-bottom:1px solid ${c.border};display:flex;align-items:center;gap:14px;padding:0 18px}
    .dots{display:flex;gap:8px;flex:0 0 62px}
    .dots i{width:11px;height:11px;border-radius:50%;background:#f87171}
    .dots i:nth-child(2){background:#fbbf24}
    .dots i:nth-child(3){background:#34d399}
    .navbtns{display:flex;gap:8px;color:${c.urlColor};font-size:15px;flex:0 0 52px}
    .url{flex:1;height:28px;border-radius:8px;background:${c.urlBg};border:1px solid ${c.border};display:flex;align-items:center;gap:9px;padding:0 12px;font-size:12.5px;color:${c.urlColor};font-family:Consolas,'Courier New',monospace}
    .url b{font-weight:600;color:${c.urlText}}
    .url .lock{width:9px;height:9px;border-radius:3px;background:#22c55e;opacity:.85}
    .right{display:flex;gap:7px;flex:0 0 62px;justify-content:flex-end}
    .right i{width:15px;height:15px;border-radius:5px;background:${c.border}}
    .viewport{flex:1;min-height:0;overflow:hidden;position:relative}
    ${css}
  `,
    `<div class="browser"><div class="chrome"><div class="dots"><i></i><i></i><i></i></div><div class="navbtns"><span>&#8592;</span><span>&#8594;</span></div><div class="url"><span class="lock"></span><b>${url}</b></div><div class="right"><i></i><i></i></div></div><div class="viewport">${body}</div></div>`,
  );
}
