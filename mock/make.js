// Throwaway mock. Reads the built index.html, applies the five "unslop" fixes, writes mock/after.html.
// Run: node mock/make.js   (the real src/app.html is not touched)
const fs = require('fs');
const path = require('path');
let html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

function rep(name, find, to) {
  const hits = typeof find === 'string' ? html.split(find).length - 1 : (html.match(new RegExp(find.source, find.flags + 'g')) || []).length;
  if (hits !== 1) { console.error('Patch "' + name + '" matched ' + hits + ' times, expected 1'); process.exit(1); }
  html = html.replace(find, () => to);
}

const LEGEND = `'<div class="legend">'+[['pre','0%'],['early','1 to 49%'],['mid','50 to 89%'],['done','90 to 100%'],['shared mid','Ring: shared figure'],['na','No public figure']].map(function(b){return '<span><i class="dot '+b[0]+'"></i>'+b[1]+'</span>';}).join('')+'</div>'`;

// Fix 1: no hero. The promise moves into the header line.
rep('brand line', '<span>Every figure sourced</span>', '<span>Construction progress, station by station. Every figure sourced.</span>');
rep('dashboard hero', /var h='<section class="hero"><div class="wrap"><h1>How far along[\s\S]*?'<main><div class="wrap"><div class="cards">';/,
  `var h='<main><div class="wrap"><h1 class="page-h">How far along are our new railways?</h1>'+${LEGEND}+'<div class="cards">';`);
rep('news hero', /var h='<section class="hero"><div class="wrap"><h1>Railway news<\/h1>'\+[\s\S]*?'<main><div class="wrap"><div class="nfilters">/,
  `var h='<main><div class="wrap"><h1 class="page-h">Railway news</h1><p class="lede">Links to news reports and official releases about the four lines, newest first.</p><div class="nfilters">`);

// Fix 2: the dot strip is the card. No lead bar, no footer counts, one legend above the first strip.
rep('lead bar', `barHTML(v,'lead')+stripHTML(L);`, `stripHTML(L);`);
rep('strip min width', `<div class="rt-track" style="min-width:'+(L.stations.length*26)+'px">`, `<div class="rt-track">`);
rep('footer counts', /'<div class="kv"><b>'\+L\.stations\.length\+' stations<\/b>[\s\S]*?'<\/span><\/div>'\+\n/, '');
rep('bottom legend', /h\+='<\/div><div class="legend" style="border:0;padding:36px 0 0">'[\s\S]*?'<\/div><\/div><\/main>';/, `h+='</div></div></main>';`);

// Fix 4: quiet the absences.
rep('segment pill', `'<span class="pill '+statusClass(S.status)+'">'+esc(S.status||'Unreported')+'</span>'+`,
  `(S.status&&S.status!==L.status?'<span class="pill '+statusClass(S.status)+'">'+esc(S.status)+'</span>':'<span></span>')+`);
rep('segment bar', `barHTML(sv)+'</div>'+`, `(sv==null?'':barHTML(sv))+'</div>'+`);
rep('station badge', `<span class="badge num '+band(sv)+(shared(s)?' shared':'')+'">'+ptxt(s.completion)+'</span></button>'`,
  `'+(sv==null?'<span class="vh">Unreported</span>':'<span class="val num">'+ptxt(s.completion)+'</span>')+'</button>'`);

// Fix 5: summary is one plain row of facts, with the same headline figure as the dashboard.
rep('headline tile', `'<div><div class="k">Overall completion</div><div class="v num">'+ptxt(L.completion)+'</div>'+(v!=null?'<div class="src">'+esc(asOfTxt(L.completion))+(L.completion.note?'. '+esc(L.completion.note):'')+'</div>'+srcLinks(L.completion):'')+'</div>'+`,
  `headTile(L)+`);
rep('last updated tile', `'<div><div class="k">Tracker last updated</div><div class="v sm">'+esc(fmtDate(D.meta.lastUpdated))+'</div></div>'+`, `''+`);
rep('headTile fn', `function renderLine(L){`, `function headTile(L){
  var c=L.completion, lab='Overall completion', sub='';
  if(pct(c)==null){ var best=null;
    (L.segments||[]).forEach(function(S){ if(pct(S.completion)!=null&&(!best||String(S.completion.asOf||'')>String(best.completion.asOf||''))) best=S; });
    if(best){ c=best.completion; lab=best.name+' only'; sub='. Whole line: Unreported'; } }
  if(pct(c)==null) return '<div><div class="k">Overall completion</div><div class="v num"><span class="unrep">Unreported</span></div></div>';
  return '<div><div class="k">'+esc(lab)+'</div><div class="v num">'+ptxt(c)+'</div><div class="src">'+esc(asOfTxt(c))+(c.note?'. '+esc(c.note):'')+sub+'</div>'+srcLinks(c)+'</div>';
}
function renderLine(L){`);

rep('footer colours', 'Blue is 50 to 89%. Green is 90 to 100%.', 'Light green is 50 to 89%. Dark green is 90 to 100%.');

// Fix 3 (one job for blue) and the styling for the fixes above.
rep('styles', '</style>', `
/* ---- MOCK overrides ---- */
:root{--b-mid:#4aa377;--b-done:#0f6238}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--b-mid:#3f8f66;--b-done:#7be0a8}}
:root[data-theme="dark"]{--b-mid:#3f8f66;--b-done:#7be0a8}
.pill.s-uc,.pill.n-funding{color:var(--ink-2)}
.brand span{letter-spacing:0;text-transform:none;font-size:13px}
.kv b,.seg .t b,.summary .k{letter-spacing:0;text-transform:none;font-size:12.5px}
.page-h{font-size:clamp(22px,3vw,28px);font-weight:800;letter-spacing:-.015em;margin-bottom:28px}
.lede{color:var(--ink-2);font-size:14.5px;max-width:70ch;margin:-16px 0 28px}
.rt-wrap{overflow:visible}
.rt-seg,.rt-st{min-width:0}
.wrap>.legend{border:0;padding:0;margin:-12px 0 28px}
.srow .val{font-weight:700;font-size:14.5px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.summary{display:flex;flex-wrap:wrap;gap:24px 56px;background:none;border:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);border-radius:0;padding:24px 0}
.summary>div{background:none;padding:0;max-width:28ch}
@media (max-width:860px){
  .rt-track{flex-wrap:wrap;gap:18px 10px}
  .rt-seg{flex:1 1 100% !important}
  .rt-st i{width:12px;height:12px}
}
</style>`);

fs.writeFileSync(path.join(__dirname, 'after.html'), html);
console.log('Wrote mock/after.html');
