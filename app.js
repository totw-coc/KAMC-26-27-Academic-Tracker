(() => {
const KEY = 'kamc-em-tracker-v1', STAGES = ['Not started','Studying','Reviewed'];
let st = {s:{}, exp:0};
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.s) st = r; } catch (e) {}
const $ = q => document.querySelector(q), app = $('#app');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { alert('Browser storage is unavailable. Export your progress to keep it.'); } };
const tid = (b, i) => b.id + '-' + i;
const stage = (b, i) => st.s[tid(b, i)] || 0;
const bp = b => b.topics.reduce((a, _, i) => a + stage(b, i), 0) / (2 * b.topics.length) * 100;
const bd = b => b.topics.filter((_, i) => stage(b, i) === 2).length;
const group = ids => { const bs = ids.map(i => BLOCKS.find(b => b.id === i)); const n = bs.reduce((a, b) => a + b.topics.length, 0);
  return bs.reduce((a, b) => a + bp(b) * b.topics.length, 0) / n; };
const all = () => group(BLOCKS.map(b => b.id));
const bar = (p, c) => `<div class="bar"><i style="width:${p.toFixed(1)}%;--c:${c || ''}"></i></div>`;

function left(d) {
  const t = new Date(d + 'T00:00:00') - Date.now();
  if (t <= 0) return new Date().toDateString() === new Date(d + 'T00:00:00').toDateString() ? {txt: 'Today', sub: 'Good luck'} : {txt: 'Done', sub: 'Quiz date passed', past: 1};
  const days = Math.floor(t / 864e5), h = Math.floor(t % 864e5 / 36e5);
  return {txt: days, sub: `day${days === 1 ? '' : 's'}, ${h} h to go`};
}
const nextQuiz = () => QUIZZES.find(q => !left(q.date).past);

function overview() {
  const nq = nextQuiz(), total = BLOCKS.reduce((a, b) => a + b.topics.length, 0), done = BLOCKS.reduce((a, b) => a + bd(b), 0), p = all();
  app.innerHTML = `
  <div class="hero"><div class="ring" style="--p:${p.toFixed(0)}"><span>${p.toFixed(0)}%</span></div>
  <div><h1>Academic activity objectives 2026/2027</h1>
  <p class="lede">${done} of ${total} lectures reviewed across ${BLOCKS.length} blocks. Open a block to mark topics as studying or reviewed.</p></div></div>
  <h2>Quiz countdown</h2>
  <div class="grid">${QUIZZES.map(q => { const l = left(q.date), g = group(q.blocks);
    return `<section class="card quiz ${q === nq ? 'next' : ''}"><h3>Quiz ${q.n}${q === nq ? ' (next)' : ''}</h3>
    <div class="count">${l.txt} <small>${l.sub}</small></div><p class="when">${q.label}</p>
    ${bar(g)}<div class="meta"><span>Ready</span><span>${g.toFixed(0)}%</span></div>
    <div class="chips">${q.blocks.map(id => `<a class="chip" href="#b/${id}">${BLOCKS.find(b => b.id === id).name}</a>`).join('')}</div></section>`; }).join('')}</div>
  <h2>Blocks</h2>
  <div class="grid">${BLOCKS.map(b => { const q = QUIZZES.find(q => q.blocks.includes(b.id));
    return `<a class="card block" href="#b/${b.id}" style="--c:${b.color}"><h3>${b.name}</h3>${bar(bp(b), b.color)}
    <div class="meta"><span>${bd(b)}/${b.topics.length} reviewed</span><span>Quiz ${q.n}</span></div></a>`; }).join('')}</div>`;
}

let filt = {q: '', lvl: '', stg: ''};
function block(id) {
  const b = BLOCKS.find(x => x.id === id); if (!b) return overview();
  const quiz = QUIZZES.find(q => q.blocks.includes(id));
  app.innerHTML = `<a class="back" href="#">Back to overview</a>
  <h1 style="color:${b.color}">${b.name}</h1><p class="lede">Quiz ${quiz.n}: ${quiz.label}. Tap a status button to cycle Not started, Studying, Reviewed.</p>
  ${bar(bp(b), b.color)}<div class="meta"><span>${bd(b)}/${b.topics.length} reviewed</span><span>${bp(b).toFixed(0)}%</span></div>
  <div class="tools"><input id="q" type="search" placeholder="Search topics" value="${filt.q}" aria-label="Search topics">
  <select id="lv" aria-label="Level"><option value="">All levels</option><option value="J">Junior</option><option value="S">Senior</option></select>
  <select id="sg" aria-label="Status"><option value="">Any status</option><option value="0">Not started</option><option value="1">Studying</option><option value="2">Reviewed</option></select></div>
  <div id="list"></div>`;
  $('#lv').value = filt.lvl; $('#sg').value = filt.stg;
  const list = () => {
    const rows = b.topics.map((t, i) => ({t, i, s: stage(b, i)})).filter(r =>
      r.t[0].toLowerCase().includes(filt.q.toLowerCase()) && (!filt.lvl || r.t[2] === filt.lvl) && (filt.stg === '' || r.s == filt.stg));
    $('#list').innerHTML = rows.length ? rows.map(r => `<div class="card topic s${r.s}"><div><h4>${r.t[0]}</h4>
      <div class="tags">${FORMATS[r.t[1]]} | ${r.t[2] === 'J' ? 'Junior' : 'Senior'}</div></div>
      <button class="stage" data-i="${r.i}" aria-label="${r.t[0]}: ${STAGES[r.s]}. Change status">${STAGES[r.s]}</button></div>`).join('')
      : '<p class="empty">No topics match these filters.</p>';
  };
  list();
  $('#q').oninput = e => { filt.q = e.target.value; list(); };
  $('#lv').onchange = e => { filt.lvl = e.target.value; list(); };
  $('#sg').onchange = e => { filt.stg = e.target.value; list(); };
  $('#list').onclick = e => { const bt = e.target.closest('.stage'); if (!bt) return;
    const k = tid(b, +bt.dataset.i); st.s[k] = ((st.s[k] || 0) + 1) % 3; if (!st.s[k]) delete st.s[k]; save();
    const y = scrollY, f = bt.dataset.i; block(id); scrollTo(0, y); const nb = document.querySelector(`[data-i="${f}"]`); nb && nb.focus(); banner(); };
}

function banner() {
  const has = Object.keys(st.s).length, old = Date.now() - st.exp > 14 * 864e5;
  $('#banner').innerHTML = has && old ? `<span>${st.exp ? 'Your last export was over 14 days ago.' : 'You have not exported your progress yet.'} Back it up before changing devices or clearing browser data.</span><button id="bBk">Export now</button>` : '';
  const b = $('#bBk'); if (b) b.onclick = exp;
}
function exp() {
  st.exp = Date.now(); save();
  const d = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify({app: 'kamc-em-tracker', version: 1, exported: new Date().toISOString(), s: st.s}, null, 2)], {type: 'application/json'});
  const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: `kamc-em-progress-${d}.json`});
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); banner();
}
$('#bExport').onclick = exp;
$('#fImport').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => { const j = JSON.parse(t); if (j.app !== 'kamc-em-tracker' || typeof j.s !== 'object') throw 0;
    if (!confirm('Replace the progress in this browser with the imported file?')) return;
    st.s = j.s; st.exp = Date.now(); save(); route(); banner(); })
  .catch(() => alert('This file is not a valid progress export from this tracker.')).finally(() => e.target.value = '');
};
$('#bReset').onclick = () => { if (confirm('Erase all progress in this browser? Export first if you may need it.')) { st = {s: {}, exp: st.exp}; save(); route(); banner(); } };
$('.btn').onkeydown = e => e.key === 'Enter' && $('#fImport').click();

function route() { const h = location.hash.slice(1).split('/'); h[0] === 'b' ? block(h[1]) : overview(); }
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });
setInterval(() => { if (!location.hash) route(); }, 6e4);
route(); banner();
})();
