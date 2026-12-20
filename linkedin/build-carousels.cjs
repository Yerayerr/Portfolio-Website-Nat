const { chromium } = require('playwright');
const fs = require('fs');
const R = require('path').resolve(__dirname, '..') + '/';
const F = R + 'node_modules/@fontsource-variable/';
const V = 'file://' + R + 'public/uploads/projects/villaggio/';
const W = 'file://' + R + 'public/uploads/projects/weekly-report/';
const OUT = __dirname + '/';

const css = `
@font-face{font-family:'NR';src:url(file://${F}newsreader/files/newsreader-latin-opsz-normal.woff2) format('woff2');font-weight:200 800}
@font-face{font-family:'SG';src:url(file://${F}schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2) format('woff2');font-weight:400 900}
@page{size:1080px 1350px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'SG';color:#2e3518;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;background:#faf2e6;padding:96px 88px 0;display:flex;flex-direction:column;page-break-after:always}
.s:last-child{page-break-after:auto}
.k{font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:#5c6939;font-weight:600;display:flex;gap:18px;align-items:center}
.k i{font-style:normal;background:#dbd9af;color:#3d4720;border-radius:99px;padding:6px 16px;letter-spacing:.06em}
h1,h2{font-family:'NR';font-weight:420;letter-spacing:-.015em;color:#3d4720}
h1{font-size:104px;line-height:.98;margin-top:34px}
h2{font-size:68px;line-height:1.04;margin-top:26px}
p.lead{font-size:31px;line-height:1.42;margin-top:30px;color:#3f4626;max-width:880px}
ul{list-style:none;margin-top:34px;display:grid;gap:22px}
li{font-size:28px;line-height:1.38;padding-left:44px;position:relative;color:#3f4626}
li:before{content:"";position:absolute;left:4px;top:13px;width:16px;height:16px;border-radius:50%;background:#97a172}
li b{color:#2e3518;font-weight:640}
.shot{margin-top:44px;border-radius:22px;overflow:hidden;border:1.5px solid rgba(92,105,57,.22);box-shadow:0 40px 80px -48px rgba(61,71,32,.55);background:#fffaf2}
.shot img{display:block;width:100%}
.shot.bleed{margin-right:-88px;border-radius:22px 0 0 22px;border-right:0}
.cap{font-size:22px;color:#565d35;margin-top:16px}
.crop{height:var(--h)}.crop img{height:100%;object-fit:cover;object-position:top left}
.files{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:56px}
.files div{background:#fffaf2;border:1.5px solid rgba(92,105,57,.22);border-radius:18px;padding:22px 18px;font-size:23px;line-height:1.3;color:#3d4720;font-weight:560}
.files div small{display:block;font-weight:400;color:#565d35;font-size:19px;margin-top:8px}
.join{text-align:center;font-size:44px;color:#97a172;margin:18px 0}
.one{background:linear-gradient(180deg,#e6e6bd,#cfd09f);color:#3d4720;border:1.5px solid rgba(61,71,32,.18);border-radius:22px;padding:28px 32px;font-family:'NR';font-size:42px;text-align:center}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:56px}
.ba>div{border-radius:24px;padding:30px 30px 34px}
.ba .b4{background:#fffaf2;border:1.5px solid rgba(92,105,57,.22)}
.ba .af{background:linear-gradient(180deg,#e6e6bd,#cfd09f);color:#3d4720;border:1.5px solid rgba(61,71,32,.18)}
.ba h4{font-size:21px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#5c6939}
.ba .af h4{color:#5c6939}
.ba li{padding-left:6px}.ba li:before{display:none}.ba li::marker{color:#97a172;font-weight:600}
.ba ol{margin-top:18px;padding-left:30px;display:grid;gap:12px;font-size:25px;line-height:1.3;color:#3f4626}
.ba .af p{font-family:'NR';font-size:44px;line-height:1.1;margin-top:20px}
.ba .af small{display:block;font-size:22px;margin-top:16px;color:#4b5428;line-height:1.4}
.dark .shot{border-color:rgba(61,71,32,.25);box-shadow:0 40px 80px -40px rgba(61,71,32,.7)}

.ft{position:absolute;left:88px;right:88px;bottom:52px;display:flex;justify-content:space-between;font-size:20px;color:#565d35;border-top:1.5px solid rgba(92,105,57,.2);padding-top:22px}
.dark{background:linear-gradient(180deg,#e6e6bd 0%,#dbd9af 50%,#cfd09f 100%);color:#3d4720}
.dark .k,.dark h1,.dark h2,.dark p,.dark ul,.dark .tags,.dark .cta,.dark .shot{position:relative;z-index:2}
.dark h1,.dark h2{color:#3d4720}.dark .k{color:#5c6939}.dark .k i{background:#3d4720;color:#fffaf2}
.dark p.lead,.dark li{color:rgba(61,71,32,.9)}.dark li b{color:#2e3518}.dark li:before{background:#66723f}
.dark .ft{color:#fffaf2;border-color:rgba(255,250,242,.35);z-index:3}
.dark .rays{position:absolute;inset:0;z-index:0;background:repeating-conic-gradient(from 0deg at 84% 6%,rgba(255,250,242,.55) 0deg .5deg,transparent .5deg 5.5deg);-webkit-mask-image:radial-gradient(75% 60% at 84% 6%,#000 0%,transparent 75%)}
.dark .sun{position:absolute;inset:0;z-index:0;background:radial-gradient(42% 30% at 84% 6%,rgba(255,250,242,.8),transparent 70%)}
.dark .hill{position:absolute;left:0;right:0;bottom:0;z-index:1}
.dark .note2{font-size:21px;color:#4b5428;line-height:1.45;margin-top:22px}
.glow{display:none}
.arch{position:absolute!important;z-index:2;right:88px;bottom:190px;width:470px;height:560px;border-radius:999px 999px 26px 26px;overflow:hidden;border:8px solid #fffaf2;background:#fffaf2;box-shadow:0 40px 80px -40px rgba(61,71,32,.55)}
.arch img{width:100%;height:100%;object-fit:cover}
.tags{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;max-width:420px}
.tags span{font-size:21px;border:1.5px solid rgba(61,71,32,.35);border-radius:99px;padding:8px 18px;color:#3d4720;background:rgba(255,250,242,.45)}
.light .tags span{border-color:rgba(92,105,57,.35);color:#3d4720}
.row{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:40px}
.row .shot{margin-top:0}
.flow{display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr;align-items:center;margin-top:44px}
.flow .st{background:#fffaf2;border:1.5px solid rgba(92,105,57,.22);border-radius:26px;padding:28px 24px;min-height:250px}
.flow .n{font-family:'NR';font-size:64px;color:#97a172;line-height:1}
.flow h3{font-size:30px;margin-top:18px;color:#2e3518;font-weight:640}
.flow p{font-size:23px;line-height:1.4;margin-top:12px;color:#565d35}
.flow .ar{text-align:center;font-size:40px;color:#97a172}
.note{margin-top:auto;margin-bottom:130px;font-size:22px;line-height:1.45;color:#565d35;background:#dbd9af55;border-left:5px solid #97a172;padding:18px 24px;border-radius:0 14px 14px 0}
.big{font-family:'NR';font-size:56px;line-height:1.12;color:#3d4720;margin-top:40px;max-width:900px}
.cta{margin-top:44px;display:inline-flex;align-self:flex-start;background:#3d4720;color:#fbf4e8;font-size:26px;font-weight:600;border-radius:99px;padding:20px 34px}
.dark .cta{background:#3d4720;color:#fffaf2}
`;
const foot = (i, n, dark) => `<div class="ft"><span>Natasha Vania Sugijantono</span><span>${i} / ${n}</span></div>`;

function deck(slides) { const n = slides.length; return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${slides.map((s, i) => s.replace('%FT%', foot(i + 1, n))).join('')}</body></html>`; }

const villaggio = deck([
`<section class="s dark"><div class="sun"></div><div class="rays"></div><svg class="hill" width="1080" height="300" viewBox="0 0 1080 300"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#abba7e" stop-opacity=".6"/><stop offset=".6" stop-color="#97a172" stop-opacity=".92"/><stop offset="1" stop-color="#66723f"/></linearGradient></defs><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60 L1080 56 L1080 300 L0 300Z" fill="url(#hg)"/><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60" fill="none" stroke="#3d4720" stroke-width="3"/><path d="M960 60 L1080 56" fill="none" stroke="#3d4720" stroke-width="3" stroke-dasharray="9 8"/><g fill="#fffaf2" stroke="#3d4720" stroke-width="3"><circle cx="140" cy="108" r="7"/><circle cx="260" cy="162" r="7"/><circle cx="690" cy="122" r="7"/><circle cx="790" cy="88" r="7"/></g><circle cx="960" cy="60" r="11" fill="#3d4720"/></svg>
  <div class="k">Project <i>Dashboard</i></div>
  <h1>Villaggio<br>leasing<br>dashboard</h1>
  <p class="lead" style="max-width:420px;font-size:29px">One view of a whole outlet mall: occupancy, rent, sales and every lease that needs attention.</p>
  <div class="tags"><span>Next.js</span><span>TypeScript</span><span>SVG charts</span><span>Vercel</span></div>
  <div class="arch"><img src="${V}01-dashboard.webp" style="object-position:28% 40%"></div>
  %FT%</section>`,
`<section class="s">
  <div class="k">The problem</div>
  <h2>Accurate spreadsheets that never talked to each other</h2>
  <p class="lead">The leasing team kept an occupancy database, tenant sales, rent schedules and relief letters in separate files.</p>
  <p class="lead">A simple question, like <em>which leases end in six months, and are those tenants selling well?</em>, meant opening three files and cross-checking by hand.</p>
  <div class="files"><div>Occupancy database<small>weekly</small></div><div>Tenant sales<small>revenue sharing</small></div><div>Rent schedules<small>stepped & fixed</small></div><div>Relief letters<small>special terms</small></div></div>
  <div class="join">↓</div>
  <div class="one">One dashboard for the whole mall</div>
  %FT%</section>`,
`<section class="s">
  <div class="k">What it shows</div>
  <h2>The figures that matter, first</h2>
  <ul>
    <li><b>Headline KPIs:</b> lettable area, occupancy, rent and service charge, each clickable to its detail</li>
    <li><b>Tenancy mix</b> by rent scheme, theme and big retail group</li>
    <li><b>Reminders and recommended actions</b> worked out from the week's data</li>
  </ul>
  <div class="shot bleed"><img src="${V}01-dashboard.webp"></div>
  %FT%</section>`,
`<section class="s">
  <div class="k">Interactive floor plan</div>
  <h2 style="font-size:60px">The mall flyer, turned into a chart</h2>
  <p class="lead" style="font-size:28px;margin-top:22px">Each lot is drawn to its real area. Colour it by theme, scheme, lease end, retail group or recent changes, and click a lot for its history.</p>
  <div class="shot" style="margin-top:34px"><img src="${V}04-floorplan-lease-end.webp"></div>
  <div class="shot" style="margin-top:20px"><img src="${V}05-floorplan-groups.webp"></div>
  <p class="cap">Top: by lease end (red ends within 6 months, amber within 16). Bottom: by retail group.</p>
  %FT%</section>`,
`<section class="s">
  <div class="k">Beyond the overview</div>
  <h2>Trends, tenants and the terms behind them</h2>
  <div class="shot crop" style="--h:420px"><img src="${V}03-trends.webp"></div>
  <div class="row" style="margin-top:26px"><div><div class="shot"><img src="${V}06-tenants.webp"></div><p class="cap">Filterable tenant table</p></div><div><div class="shot"><img src="${V}07-relief.webp"></div><p class="cap">Relief and special terms</p></div></div>
  <p class="lead" style="font-size:25px;margin-top:22px">Plus rent changes, a "what changed" view between uploads, and English / Bahasa Indonesia.</p>
  %FT%</section>`,
`<section class="s dark"><div class="sun"></div><div class="rays"></div><svg class="hill" width="1080" height="300" viewBox="0 0 1080 300"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#abba7e" stop-opacity=".6"/><stop offset=".6" stop-color="#97a172" stop-opacity=".92"/><stop offset="1" stop-color="#66723f"/></linearGradient></defs><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60 L1080 56 L1080 300 L0 300Z" fill="url(#hg)"/><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60" fill="none" stroke="#3d4720" stroke-width="3"/><path d="M960 60 L1080 56" fill="none" stroke="#3d4720" stroke-width="3" stroke-dasharray="9 8"/><g fill="#fffaf2" stroke="#3d4720" stroke-width="3"><circle cx="140" cy="108" r="7"/><circle cx="260" cy="162" r="7"/><circle cx="690" cy="122" r="7"/><circle cx="790" cy="88" r="7"/></g><circle cx="960" cy="60" r="11" fill="#3d4720"/></svg>
  <div class="k">Result</div>
  <p class="big">The weekly update becomes an upload instead of an afternoon of cross-checking.</p>
  <ul>
    <li>Lease expiries and rent steps surface <b>before</b> they're due</li>
    <li>Occupancy, sales and space read <b>side by side</b></li>
    <li>Designed, analysed and built end to end by me</li>
  </ul>
  <div class="cta">Full case study + video: natasha-vania.vercel.app</div>
  <p class="note2">Tenant names and figures shown are anonymised and scaled. The layout and features are real.</p>
  <div class="shot bleed crop" style="--h:330px;margin-top:40px"><img src="${V}08-rent-changes.webp"></div>
  %FT%</section>`,
]);

const weekly = deck([
`<section class="s dark"><div class="sun"></div><div class="rays"></div><svg class="hill" width="1080" height="300" viewBox="0 0 1080 300"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#abba7e" stop-opacity=".6"/><stop offset=".6" stop-color="#97a172" stop-opacity=".92"/><stop offset="1" stop-color="#66723f"/></linearGradient></defs><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60 L1080 56 L1080 300 L0 300Z" fill="url(#hg)"/><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60" fill="none" stroke="#3d4720" stroke-width="3"/><path d="M960 60 L1080 56" fill="none" stroke="#3d4720" stroke-width="3" stroke-dasharray="9 8"/><g fill="#fffaf2" stroke="#3d4720" stroke-width="3"><circle cx="140" cy="108" r="7"/><circle cx="260" cy="162" r="7"/><circle cx="690" cy="122" r="7"/><circle cx="790" cy="88" r="7"/></g><circle cx="960" cy="60" r="11" fill="#3d4720"/></svg>
  <div class="k">Project <i>Automation</i></div>
  <h1>Weekly<br>report<br>automation</h1>
  <p class="lead" style="max-width:420px;font-size:29px">My Notion task tracker, turned into the Monday report deck automatically.</p>
  <div class="tags"><span>Notion API</span><span>JavaScript</span><span>PptxGenJS</span><span>Vercel</span></div>
  <div class="arch"><img src="${W}02-slide-cover.webp" style="object-position:92% 50%"></div>
  %FT%</section>`,
`<section class="s">
  <div class="k">The problem</div>
  <h2>Rebuilding the same slides every Monday</h2>
  <p class="lead">My work was already tracked in a Notion Weekly Tracker. Yet each week I copied task names into slides, sorted them into categories, fixed the date range and coloured every status by hand.</p>
  <p class="lead">Small, repetitive work, and easy to get slightly wrong.</p>
  <div class="ba"><div class="b4"><h4>Before, every Monday</h4><ol><li>Copy task names</li><li>Sort into categories</li><li>Fix the date range</li><li>Colour each status</li><li>Check nothing's missing</li></ol></div>
  <div class="af"><h4>After</h4><p>Open the page. The deck is ready.</p><small>A small web app reads the tracker and builds the slides by itself.</small></div></div>
  %FT%</section>`,
`<section class="s">
  <div class="k">How it works</div>
  <h2 style="font-size:60px">From tracker to slides in three steps</h2>
  <div class="flow">
    <div class="st"><div class="n">1</div><h3>Read Notion</h3><p>Tasks due last week and this week, with status and scope.</p></div><div class="ar">→</div>
    <div class="st"><div class="n">2</div><h3>Sort &amp; date</h3><p>Grouped by scope, meetings first, dates filled in every Monday.</p></div><div class="ar">→</div>
    <div class="st"><div class="n">3</div><h3>Present</h3><p>Full-screen in the browser, or download as .pptx.</p></div>
  </div>
  <div class="shot" style="margin-top:44px"><img src="${W}03-slide-report.webp"></div>
  <p class="cap">Last week and this week's plan, with a status pill on every task.</p>
  %FT%</section>`,
`<section class="s">
  <div class="k">Edit, safely</div>
  <h2>Adjust the report without touching Notion</h2>
  <ul>
    <li><b>Rename, restatus, add or hide</b> work just for the report</li>
    <li><b>Notion is only ever read,</b> so the tracker can't be damaged</li>
    <li><b>Nothing gets lost:</b> other open tasks wait in a tray, one click away</li>
  </ul>
  <div class="shot bleed"><img src="${W}06-edit-dialog.webp"></div>
  %FT%</section>`,
`<section class="s dark"><div class="sun"></div><div class="rays"></div><svg class="hill" width="1080" height="300" viewBox="0 0 1080 300"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#abba7e" stop-opacity=".6"/><stop offset=".6" stop-color="#97a172" stop-opacity=".92"/><stop offset="1" stop-color="#66723f"/></linearGradient></defs><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60 L1080 56 L1080 300 L0 300Z" fill="url(#hg)"/><path d="M0 150 C60 115 95 95 140 108 C190 122 205 160 260 162 C420 158 560 140 690 122 C730 116 745 92 790 88 C860 80 900 66 960 60" fill="none" stroke="#3d4720" stroke-width="3"/><path d="M960 60 L1080 56" fill="none" stroke="#3d4720" stroke-width="3" stroke-dasharray="9 8"/><g fill="#fffaf2" stroke="#3d4720" stroke-width="3"><circle cx="140" cy="108" r="7"/><circle cx="260" cy="162" r="7"/><circle cx="690" cy="122" r="7"/><circle cx="790" cy="88" r="7"/></g><circle cx="960" cy="60" r="11" fill="#3d4720"/></svg>
  <div class="k">Result</div>
  <p class="big">Building the weekly report went from a manual chore to opening a page.</p>
  <ul>
    <li>Dates and sections are <b>always right</b></li>
    <li>Edits saved online, and the app is <b>password-protected</b></li>
    <li>The time saved goes into the meeting itself</li>
  </ul>
  <div class="cta">Full case study + video: natasha-vania.vercel.app</div>
  <p class="note2">Tasks shown are sample data. Design, build and deployment by me.</p>
  <div class="shot bleed crop" style="--h:360px;margin-top:40px"><img src="${W}01-overview.webp"></div>
  %FT%</section>`,
]);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [name, html] of [['Villaggio-leasing-dashboard', villaggio], ['Weekly-report-automation', weekly]]) {
    fs.writeFileSync(OUT + name + '.html', html);
    await p.goto('file://' + OUT + name + '.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: OUT + name + '.pdf', width: '1080px', height: '1350px', printBackground: true });
    const n = await p.locator('.s').count();
    for (let i = 0; i < n; i++) await p.locator('.s').nth(i).screenshot({ path: OUT + `${name}-${i + 1}.png` });
    // overflow check
    console.log(name, await p.evaluate(() => [...document.querySelectorAll('.s')].map((s, i) => { const ft = s.querySelector('.ft').getBoundingClientRect().top; const els = [...s.querySelectorAll('.shot,.lead,ul,.cap,.row,.cta,.note,.flow')]; const max = Math.max(...els.map(e => e.getBoundingClientRect().bottom)); return `${i + 1}:${Math.round(ft - max)}`; }).join(' ')));
  }
  await b.close();
})();
