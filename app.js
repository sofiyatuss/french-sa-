{
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<b>$1</b>');
const fq = s => esc(s).replace(/___/g, '<span style="display:inline-block;min-width:3.2em;border-bottom:2px solid var(--red)">&nbsp;</span>');
const clean = s => String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
const norm = s => clean(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe');
const rand = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- saved state ---------- */
const KEY = 'fr-b1b2-v1';
let S = {best:{}, known:{}, drafts:{}};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- topics plug into the rest ---------- */
(FR.topics || []).forEach(t => {
  if (t.vocab) FR.decks.push({id:'t-' + t.id, n:t.n, d:'Thème · ' + t.can, c:t.vocab, topic:t.id});
  (t.prompts || []).forEach(p => FR.prompts.push(p));
});

/* ---------- practice units ---------- */
const U = {};
const fixOpts = tasks => tasks.forEach(t => { let prev; t.items.forEach(it => { if (it.o === 'same') it.o = prev; if (it.o) prev = it.o; }); });
FR.liuSets.forEach(s => U[s.id] = Object.assign({}, s, {sec:'langue', tasks:[{title:s.title, instr:s.sub, items:s.items}]}));
FR.texts.forEach(t => U[t.id] = Object.assign({}, t, {sec:'lecture'}));
FR.tracks.forEach(t => U[t.id] = Object.assign({}, t, {sec:'ecoute'}));
(FR.topics || []).forEach(t => ['reading', 'listening', 'sik'].forEach(k => {
  if (t[k]) U[t[k].id] = Object.assign({}, t[k], {sec:'themes', back:'t-' + t.id, topic:t.n, kind:k});
}));
Object.values(U).forEach(u => fixOpts(u.tasks));
const SEC = {home:'Accueil', langue:'Langue en contexte', lecture:'Lecture', ecoute:'Écoute', ecriture:'Rédaction', vocab:'Vocabulaire', themes:'Thèmes'};

const unitCard = u => {
  const b = S.best[u.id];
  return `<button class="unit card" data-act="open" data-id="${u.id}"><b>${esc(u.title)}</b><span class="mute">${esc(u.sub || '')}</span>
  <span class="bar"><i style="width:${b || 0}%"></i></span><span class="mute" style="font-size:14px">${b != null ? 'Best: ' + b + '%' : 'Not tried yet'}</span></button>`;
};
const secAvg = sec => { const us = Object.values(U).filter(u => u.sec === sec); if (!us.length) return 0; return Math.round(us.reduce((a, u) => a + (S.best[u.id] || 0), 0) / us.length); };

/* ---------- views ---------- */
const sign = `<svg class="sign" viewBox="0 0 520 300" role="img" aria-label="Plaque de rue : Rue du Français">
<rect x="6" y="6" width="508" height="288" rx="26" fill="#2f6b4f"/>
<rect x="20" y="20" width="480" height="260" rx="16" fill="#1b3a8c"/>
<rect x="32" y="32" width="456" height="236" rx="10" fill="none" stroke="#fff" stroke-width="4"/>
<rect x="20" y="20" width="480" height="70" rx="16" fill="#fff" opacity=".07"/>
<text x="260" y="78" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="26">MATURA · B1–B2</text>
<line x1="150" y1="94" x2="370" y2="94" stroke="#fff" stroke-width="3"/>
<text x="260" y="138" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="600" font-size="34">RUE DU</text>
<text x="260" y="218" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="84">FRANÇAIS</text>
<g fill="#cfd6e8"><circle cx="48" cy="48" r="5"/><circle cx="472" cy="48" r="5"/><circle cx="48" cy="252" r="5"/><circle cx="472" cy="252" r="5"/></g>
<text x="260" y="252" text-anchor="middle" fill="#dfe6fb" font-family="Barlow,Arial,sans-serif" font-size="18">langue · lecture · écoute · rédaction</text>
</svg>`;

function home() {
  const secs = [['langue','Langue en contexte','#1f5fbf'],['lecture','Lecture','#e3242b'],['ecoute','Écoute','#0e8a6a']];
  const nk = Object.keys(S.known).length, tot = FR.decks.reduce((a, d) => a + d.c.length, 0);
  return `<section class="band hero"><div class="w"><div>
  <h1>Bonjour, Sofi.</h1>
  <p>Your French B1–B2 study base: the traps of language in use, B2 reading texts, listening tracks read aloud, a writing studio and flashcards, plus every topic from Unités 3 + 4 and the blocage.</p>
  <div class="hb"><button data-act="quick">Quick round · 5 questions</button><button class="alt" data-act="go" data-to="langue">Start with the traps</button></div>
  </div>${sign}</div></section>
  <section class="band" style="background:var(--red);color:#fff;padding-block:22px"><div class="w" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
  <span style="font:700 54px/1 'Barlow Condensed',sans-serif">${Math.max(daysTo(), 0)}</span>
  <span style="flex:1;min-width:200px"><b style="font-size:19px">Devoir surveillé ${dayWord(daysTo())}</b><br>18 décembre · 3 × Hören, 3 × Lesen, 3 × Sprachverwendung, 1 text on le sport</span>
  <button data-act="go" data-to="examen" style="background:#fff;color:#121a33;border:0;font-weight:600">Plan + examen blanc</button>
  <button data-act="go" data-to="themes" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.6)">Topics</button></div></section>
  <section class="band"><div class="w">
  <h2>The four parts of the exam</h2>
  <div class="grid">${FR.exam.map(x => `<div class="card"><h3><span class="dot" style="background:${x.c};${x.c === '#f2a900' ? 'color:#121a33' : ''}">${x.l}</span>${esc(x.n)}</h3>
   <p class="mute" style="margin:-4px 0 8px;font-size:14px">${esc(x.de)}</p><p style="margin:0 0 10px">${esc(x.d)}</p><p style="margin:0"><b>Tip:</b> ${esc(x.tip)}</p></div>`).join('')}</div>
  <div class="sec"><h2>Where you are</h2>
  <div class="grid">${secs.map(([k, n, c]) => { const v = secAvg(k); return `<button class="unit card" data-act="go" data-to="${k}"><b>${n}</b><span class="stat" style="margin:0"><span class="n" style="color:${c}">${v}%</span><span class="mute">average best score</span></span><span class="bar"><i style="width:${v}%;background:${c}"></i></span></button>`; }).join('')}
  <button class="unit card" data-act="go" data-to="vocab"><b>Vocabulaire</b><span class="stat" style="margin:0"><span class="n" style="color:#8a3fb8">${nk}</span><span class="mute">of ${tot} cards known</span></span><span class="bar"><i style="width:${tot ? nk / tot * 100 : 0}%;background:#8a3fb8"></i></span></button></div></div>
  </div></section>`;
}

function langue() {
  return `<section class="band"><div class="w">
  <h2>Langue en contexte</h2>
  <div class="two"><div><h3>How to attack a gap text</h3><ol class="steps">${FR.liuSteps.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol></div>
  <div><h3>Practice sets</h3><div class="grid" style="grid-template-columns:minmax(0,1fr)">${FR.liuSets.map(s => unitCard(U[s.id])).join('')}</div></div></div>
  <div class="sec"><h3>Les pièges classiques</h3><p class="mute">The traps that show up again and again. Crossed out = wrong, green = right.</p>
  <input class="search" id="tq" placeholder="Search the traps (e.g. subjonctif, dont, depuis)" autocomplete="off">
  <div class="grid" id="traps">${trapsHTML('')}</div></div>
  <div class="sec"><h3>Word formation: suffixes and genders</h3><div class="card">${FR.wordForm.map(w => `<div class="kv"><span class="w1">${esc(w.s)} <span class="chip">${esc(w.g)}</span></span><span>${esc(w.e)}</span></div>`).join('')}</div></div>
  </div></section>`;
}
const trapsHTML = q => {
  const n = norm(q);
  const list = FR.traps.filter(t => !n || norm(t.t + ' ' + t.r + ' ' + t.no + ' ' + t.yes).includes(n));
  return list.map(t => `<div class="card trap"><h3>${esc(t.t)}</h3><p style="margin:0 0 10px">${esc(t.r)}</p>${t.no ? `<p class="no" style="margin:0 0 4px">${esc(t.no)}</p>` : ''}<p class="yes" style="margin:0">${fmt(t.yes)}</p></div>`).join('') || '<p class="mute">Nothing found.</p>';
};

function lecture() {
  return `<section class="band"><div class="w">
  <h2>Lecture · B2</h2>
  <div class="two"><div><h3>Strategy</h3><ol class="steps">${FR.readSteps.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol></div>
  <div><h3>Practice texts</h3><div class="grid" style="grid-template-columns:minmax(0,1fr)">${FR.texts.map(t => unitCard(U[t.id])).join('')}</div></div></div>
  <div class="sec"><h3>Signal words that decide the answer</h3><div class="card">${FR.signals.map(s => `<div class="kv"><span><span class="w1">${esc(s.w)}</span> <span class="mute">· ${esc(s.m)}</span></span><span>${esc(s.n)}</span></div>`).join('')}</div></div>
  </div></section>`;
}

function ecoute() {
  return `<section class="band"><div class="w">
  <h2>Écoute</h2>
  <p class="mute">Recordings are read by your device's French voice. Use headphones, and play each one twice as in the exam.</p>
  <div class="two"><div><h3>Strategy</h3><ol class="steps">${FR.listenSteps.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol></div>
  <div><h3>Tracks</h3><div class="grid" style="grid-template-columns:minmax(0,1fr)">${FR.tracks.map(t => unitCard(U[t.id])).join('')}</div></div></div>
  <div class="sec"><h3>Number drill</h3><p class="mute">Hear a number, time, year or price and type it in figures (14h05, 12,50, 1987).</p>
  <div class="player"><button data-act="numplay">▶ Écouter</button><input class="tin" id="numin" inputmode="decimal" placeholder="Type what you hear" style="background:#fff;color:#121a33;flex:1;min-width:160px"><button data-act="numcheck">Vérifier</button></div>
  <p id="numfb" style="min-height:1.6em"></p></div>
  <div class="two sec"><div><h3>Spoken French</h3><div class="card">${FR.spoken.map(s => `<div class="kv"><span class="w1">${esc(s.w)}</span><span>${esc(s.m)}${s.n ? `<br><span class="mute">${esc(s.n)}</span>` : ''}</span></div>`).join('')}</div></div>
  <div><h3>Numbers that trip people up</h3><div class="card">${FR.numbers.map(s => `<div class="kv"><span class="w1">${esc(s.w)}</span><span>${esc(s.m)}</span></div>`).join('')}</div></div></div>
  </div></section>`;
}

function ecriture() {
  const p = FR.prompts.find(x => x.id === W.pid) || FR.prompts[0];
  W.pid = p.id;
  return `<section class="band"><div class="w">
  <h2>Rédaction</h2>
  <h3>Writing studio</h3>
  <div class="opts" style="margin-bottom:14px">${FR.prompts.map(x => `<label class="${x.id === p.id ? 'good' : ''}" data-act="prompt" data-id="${x.id}">${esc(x.type)}</label>`).join('')}</div>
  <div class="two"><div>
   <div class="card"><span class="chip">${esc(p.type)} · ${esc(p.words)} mots</span><p style="font-size:17px">${esc(p.t)}</p><ul style="margin:0;padding-left:1.2em">${p.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div class="stat"><span><span class="n" id="wc">0</span> <span class="mute">mots</span></span><span><span class="n" id="tm">${mmss(W.left ?? p.min * 60)}</span> <span class="mute">restant</span></span></div>
   <div class="opts"><button data-act="tstart" id="tbtn">${W.run ? 'Pause' : 'Start timer'}</button><button data-act="treset">Reset timer</button><button class="pri" data-act="wcheck">Check my text</button></div>
   <div id="wres"></div>
  </div><div>
   <textarea id="draft" placeholder="Écris ton texte ici… Leave a blank line between paragraphs." spellcheck="false" lang="fr">${esc(S.drafts[p.id] || '')}</textarea>
   <h3 style="margin-top:16px">Before you hand in</h3>
   <div class="opts" style="flex-direction:column">${FR.checklist.map((c, i) => `<label><input type="checkbox" id="ck${i}">${esc(c)}</label>`).join('')}</div>
  </div></div>
  <div class="sec"><h3>How the text is marked</h3><div class="grid">${FR.criteria.map(c => `<div class="card"><h3>${esc(c.f)}</h3><p class="mute" style="margin:-4px 0 8px;font-size:14px">${esc(c.n)}</p><p style="margin:0">${esc(c.d)}</p></div>`).join('')}</div></div>
  <div class="sec"><h3>Text types</h3>${FR.textTypes.map(t => `<details><summary>${esc(t.n)} <span class="chip">${esc(t.reg)}</span></summary><p class="mute" style="margin-top:0">${esc(t.w)}</p>
   <div class="two" style="gap:14px"><div><b>Opening</b><ul>${t.open.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b>Closing</b><ul>${t.close.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <b>Watch out</b><ul>${t.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
  <div class="sec"><h3>Phrase bank</h3><div class="grid">${FR.phrases.map(g => `<div class="card"><h3>${esc(g.g)}</h3><ul style="margin:0;padding-left:1.2em">${g.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div>
  <div class="sec"><h3>From B1 to B2</h3><div class="card">${FR.upgrades.map(u => `<div class="kv"><span class="no" style="color:var(--mute)">${esc(u.b)}</span><span class="w1" style="color:var(--ok)">${esc(u.u)}</span></div>`).join('')}</div></div>
  </div></section>`;
}

function vocab() {
  return `<section class="band"><div class="w">
  <h2>Vocabulaire</h2>
  <div class="grid">${FR.decks.map(d => { const k = d.c.filter((_, i) => S.known[d.id + ':' + i]).length; return `<button class="unit card" data-act="deck" data-id="${d.id}"><b>${esc(d.n)}</b><span class="mute">${esc(d.d)}</span><span class="bar"><i style="width:${k / d.c.length * 100}%;background:#8a3fb8"></i></span><span class="mute" style="font-size:14px">${k} / ${d.c.length} known</span></button>`; }).join('')}</div>
  <div class="sec"><h3>Search every word</h3><input class="search" id="vq" placeholder="French or English…" autocomplete="off"><div class="card" id="vres"><p class="mute" style="margin:0">Type to search ${FR.decks.reduce((a, d) => a + d.c.length, 0)} words and expressions.</p></div></div>
  </div></section>`;
}

let D = {id:null};
function deck(id) {
  const d = FR.decks.find(x => x.id === id);
  if (!d) return vocab();
  if (D.id !== id) newRound(d);
  return `<section class="band"><div class="w" style="max-width:760px">
  <button class="back" data-act="go" data-to="${d.topic ? 't-' + d.topic : 'vocab'}">← ${d.topic ? esc(d.n) : 'Vocabulaire'}</button>
  <h2>${esc(d.n)}</h2><p class="mute">${esc(d.d)}</p>
  <div id="card">${cardHTML(d)}</div>
  <div class="opts" style="justify-content:center;margin-top:10px"><button data-act="rev">${D.rev ? 'English → French' : 'French → English'}</button><button data-act="restart">Shuffle again</button></div>
  <div class="sec"><h3>All cards</h3><div class="card">${d.c.map((c, i) => `<div class="kv"><span class="w1">${S.known[d.id + ':' + i] ? '<span style="color:var(--ok)">✓</span> ' : ''}${esc(c[0])}</span><span>${esc(c[1])}</span></div>`).join('')}</div></div>
  </div></section>`;
}
function newRound(d) {
  const idx = d.c.map((_, i) => i);
  const un = idx.filter(i => !S.known[d.id + ':' + i]), kn = idx.filter(i => S.known[d.id + ':' + i]);
  D = {id:d.id, ord:shuffle(un).concat(shuffle(kn)), i:0, show:false, rev:D.rev || false, got:0};
}
function cardHTML(d) {
  if (D.i >= D.ord.length) return `<div class="fc"><div><div class="f">Bravo !</div><div class="b">${D.got} new cards marked as known this round.</div></div></div><div class="fcb"><button class="pri" data-act="restart">Another round</button></div>`;
  const c = d.c[D.ord[D.i]], front = D.rev ? c[1] : c[0], back = D.rev ? c[0] : c[1];
  return `<div class="fc" data-act="flip"><div><div class="f">${esc(front)}</div>${D.show ? `<div class="b">${esc(back)}</div>` : '<div class="b" style="opacity:.6">Tap to reveal</div>'}</div></div>
  <div class="fcb">${D.show ? '<button data-act="again">Again</button><button class="ok" data-act="got">Got it</button>' : '<button class="pri" data-act="flip">Show answer</button>'}${!D.rev ? '<button data-act="say">▶ Say it</button>' : ''}</div>
  <p class="mute" style="text-align:center">${D.i + 1} / ${D.ord.length}</p>`;
}

const daysTo = () => { const n = new Date(), t0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()); const [y, m, d] = FR.exam18.date.split('-').map(Number); return Math.round((new Date(y, m - 1, d) - t0) / 864e5); };
const dayWord = n => n > 1 ? `in ${n} days` : n === 1 ? 'tomorrow' : n === 0 ? 'today' : 'done';
const topicUnits = t => ['reading', 'listening', 'sik'].filter(k => t[k]).map(k => U[t[k].id]);
const topicPct = t => { const us = topicUnits(t); return us.length ? Math.round(us.reduce((a, u) => a + (S.best[u.id] || 0), 0) / us.length) : null; };
const KIND = {reading:'Lesen', listening:'Hören', sik:'Sprachverwendung'};

function themes() {
  const t = FR.topics || [];
  if (t.length) return `<section class="band"><div class="w">
  <h2>Thèmes · Unités 3 + 4</h2>
  <p class="mute">Your « Ich kann… » list for the devoir surveillé ${dayWord(daysTo())}. Each topic has vocab, phrases, a reading, a listening and a gap text.</p>
  <div class="grid">${t.map(x => { const p = topicPct(x), dk = FR.decks.find(d => d.id === 't-' + x.id), k = dk ? dk.c.filter((_, i) => S.known[dk.id + ':' + i]).length : 0;
   return `<button class="unit card" data-act="go" data-to="t-${x.id}"><span class="mute" style="font-size:14px">Je peux ${esc(x.can)}</span><b>${esc(x.n)}</b>
   <span class="mute" style="font-size:14px">${dk ? `${k} / ${dk.c.length} words` : ''}${p != null ? ` · exercises ${p}%` : x.prompts ? ` · ${x.prompts.length} writing prompts` : ''}</span>
   <span class="bar"><i style="width:${p != null ? p : dk ? k / dk.c.length * 100 : 0}%;background:${x.c}"></i></span></button>`; }).join('')}</div>
  </div></section>`;
  if (!t.length) return `<section class="band"><div class="w" style="max-width:760px">
  <h2>Thèmes</h2>
  <div class="card" style="text-align:center;padding:32px"><svg viewBox="0 0 200 90" width="200" height="90" aria-hidden="true"><rect x="4" y="4" width="192" height="82" rx="12" fill="#2f6b4f"/><rect x="12" y="12" width="176" height="66" rx="8" fill="#1b3a8c"/><text x="100" y="56" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="28">À VENIR</text></svg>
  <h3 style="margin-top:14px">Your topics arrive tomorrow</h3>
  <p class="mute">Each topic you send will get its own page here with:</p></div>
  <ol class="steps sec">${['A vocabulary deck (it also appears in Vocabulaire)','Key phrases and sayings for that topic','A B2 reading text with exam-style tasks','A listening track with questions','A writing prompt in the studio'].map(s => `<li><span>${s}</span></li>`).join('')}</ol>
  </div></section>`;
  return `<section class="band"><div class="w"><h2>Thèmes</h2><div class="grid">${t.map(x => `<div class="card"><h3>${esc(x.n)}</h3>
   ${x.vocab ? `<button data-act="deck" data-id="t-${x.id}" style="margin:4px 0">Vocabulary · ${x.vocab.length}</button>` : ''}
   ${x.reading ? unitCard(U[x.reading.id]) : ''}${x.listening ? unitCard(U[x.listening.id]) : ''}
   ${x.phrases ? `<ul>${x.phrases.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
   ${x.prompt ? `<button data-act="prompt" data-id="tp-${x.id}">Writing prompt</button>` : ''}</div>`).join('')}</div></div></section>`;
}

function topicPage(id) {
  const t = (FR.topics || []).find(x => x.id === id);
  if (!t) return themes();
  const dk = FR.decks.find(d => d.id === 't-' + t.id);
  const k = dk ? dk.c.filter((_, i) => S.known[dk.id + ':' + i]).length : 0;
  return `<section class="band" style="background:${t.c};color:#fff"><div class="w">
  <button class="back" data-act="go" data-to="themes" style="color:#fff">← Thèmes</button>
  <p style="margin:0;opacity:.85">Je peux ${esc(t.can)}</p><h2 style="font-size:clamp(34px,6vw,52px)">${esc(t.n)}</h2>
  ${dk ? `<div class="hb"><button data-act="deck" data-id="${dk.id}" style="background:#fff;color:#121a33;border:0;font-weight:600">Flashcards · ${k} / ${dk.c.length} known</button></div>` : ''}
  </div></section>
  <section class="band"><div class="w">
  ${t.facts ? `<h3>L'essentiel: what happened</h3><p class="mute" style="margin-top:0">From news reports, autumn 2026. Practise saying each point in French.</p><ol class="steps">${t.facts.map(f => `<li><span>${esc(f)}</span></li>`).join('')}</ol>
   <p class="mute" style="font-size:14px">Sources: ${t.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join(' · ')}</p>` : ''}
  ${topicUnits(t).length ? `<div class="sec"><h3>Exam practice</h3><div class="grid">${topicUnits(t).map(u => unitCard(u).replace('<b>', `<span class="chip">${KIND[u.kind]}</span><b>`)).join('')}</div></div>` : ''}
  ${t.prompts ? `<div class="sec"><h3>Writing prompts: every text type</h3><div class="grid">${t.prompts.map(p => `<button class="unit card" data-act="prompt" data-id="${p.id}"><span class="chip">${esc(p.type)} · ${esc(p.words)}</span><span>${esc(p.t)}</span></button>`).join('')}</div></div>` : ''}
  <div class="two sec"><div><h3>Phrases à réutiliser</h3><div class="card"><ul style="margin:0;padding-left:1.2em">${t.phrases.map(p => `<li style="margin-bottom:6px">${esc(p)}</li>`).join('')}</ul></div></div>
  <div><h3>Grammar to show off</h3><div class="card"><p style="margin:0">${esc(t.gram)}</p></div>
  ${t.exam ? `<h3 style="margin-top:20px">On the day</h3><ol class="steps">${t.exam.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>` : ''}</div></div>
  ${dk ? `<div class="sec"><h3>Vocabulaire</h3><div class="card">${dk.c.map((c, i) => `<div class="kv"><span class="w1">${S.known[dk.id + ':' + i] ? '<span style="color:var(--ok)">✓</span> ' : ''}${esc(c[0])}</span><span>${esc(c[1])}</span></div>`).join('')}</div></div>` : ''}
  </div></section>`;
}

function buildMock() {
  const pool = kind => shuffle(Object.values(U).filter(u => u.kind === kind || (kind === 'listening' && u.sec === 'ecoute') || (kind === 'reading' && u.sec === 'lecture'))).slice(0, 3).map(u => u.id);
  const sp = (FR.topics.find(t => t.id === 'sport') || {}).prompts || FR.prompts;
  S.mock = {listening:pool('listening'), reading:pool('reading'), sik:pool('sik'), prompt:sp[rand(sp.length)].id, end:null};
  save();
}
function examen() {
  const E = FR.exam18, n = daysTo();
  if (!S.mock) buildMock();
  const M = S.mock, left = M.end ? Math.max(0, Math.round((M.end - Date.now()) / 1000)) : 3 * 3600;
  const hms = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const pr = FR.prompts.find(p => p.id === M.prompt);
  const row = (lab, c, ids) => ids.filter(id => U[id]).map((id, i) => { const u = U[id], b = S.best[id]; return `<button class="unit card" data-act="open" data-id="${id}" style="flex-direction:row;align-items:center;gap:12px"><span class="dot" style="background:${c};${c === '#f2a900' ? 'color:#121a33' : ''}">${lab}</span><span style="flex:1"><b style="font-size:19px">${esc(u.title)}</b><br><span class="mute" style="font-size:14px">${esc(u.topic || SEC[u.sec])}</span></span><span style="font-weight:700;color:${b != null ? 'var(--ok)' : 'var(--mute)'}">${b != null ? b + '%' : '–'}</span></button>`; }).join('');
  return `<section class="band" style="background:var(--red);color:#fff"><div class="w" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px;align-items:end">
  <div><p style="margin:0;opacity:.9">${esc(E.name)} · 8ab · 3 hours</p><h2 style="font-size:clamp(36px,7vw,60px);margin:0">Devoir surveillé ${n > 0 ? dayWord(n) : n === 0 ? 'today. Bonne chance !' : 'is done'}</h2></div>
  <div style="text-align:right"><span style="font:700 clamp(64px,12vw,110px)/1 'Barlow Condensed',sans-serif">${Math.max(n, 0)}</span><br><span>${n === 1 ? 'day' : 'days'} left</span></div></div></section>
  <section class="band"><div class="w">
  <div class="grid">${E.parts.map(p => `<div class="card"><h3><span class="dot" style="background:${p.c};${p.c === '#f2a900' ? 'color:#121a33' : ''}">${p.l}</span>${esc(p.n)}</h3><p style="margin:0">${esc(p.d)}</p></div>`).join('')}</div>
  <div class="two sec"><div><h3>Suggested timing for 3 hours</h3><div class="card">${E.timing.map(t => `<div class="kv"><span><span class="w1">${esc(t[0])}</span> <span class="chip">${esc(t[1])}</span></span><span>${esc(t[2])}</span></div>`).join('')}</div>
  <p class="mute" style="font-size:14px">If your teacher times the sections, follow that.</p></div>
  <div><h3>Four-day plan</h3>${E.plan.map(p => `<div class="card" style="margin-bottom:10px"><b>${esc(p.d)}</b> · ${esc(p.t)}<ul style="margin:6px 0 0;padding-left:1.2em">${p.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div>
  <div class="sec"><h2>Examen blanc</h2><p class="mute">A mock in the real format: 3 listening, 3 reading and 3 gap texts from all topics, plus one sport writing task. Start the clock and work through it in order.</p>
  <div class="player" style="background:#0c1430"><span class="n" id="mt" style="font:700 44px 'Barlow Condensed',sans-serif;flex:1">${hms(left)}</span>
   <button data-act="mstart">${M.end ? 'Restart clock' : 'Start 3 h clock'}</button><button data-act="mnew" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5)">New mock</button></div>
  <div class="grid" style="margin-top:14px;grid-template-columns:minmax(0,1fr)">${row('É', '#0e8a6a', M.listening)}${row('L', '#e3242b', M.reading)}${row('G', '#1f5fbf', M.sik)}
  ${pr ? `<button class="unit card" data-act="prompt" data-id="${pr.id}" style="flex-direction:row;align-items:center;gap:12px"><span class="dot" style="background:#f2a900;color:#121a33">R</span><span style="flex:1"><b style="font-size:19px">${esc(pr.type)}</b><br><span class="mute" style="font-size:14px">${esc(pr.t)}</span></span></button>` : ''}</div></div>
  </div></section>`;
}

/* ---------- practice runner ---------- */
function itemHTML(it, n) {
  let h = `<div class="q"><p>${fq(it.q)}</p>`;
  if (it.k === 'mc' || it.k === 'tf') {
    const o = it.k === 'tf' ? ['Vrai', 'Faux'] : it.o;
    h += '<div class="opts">' + o.map((x, j) => `<label><input type="radio" name="${n}" value="${j}">${esc(x)}</label>`).join('') + '</div>';
    if (it.k === 'tf') h += `<input class="tin" style="margin-top:8px" id="${n}-j" placeholder="Justification : premiers mots…" autocomplete="off">`;
  } else h += `<input class="tin" id="${n}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${it.k === 'sa' ? 'max. 4 mots' : 'votre réponse'}">`;
  return h + `<div class="fb" id="${n}-fb"></div></div>`;
}
function runner(id) {
  if (id === 'quick' && !U.quick) makeQuick();
  const u = U[id];
  if (!u) return home();
  let left = '';
  if (u.paras) left = `<div class="text card"><h3>${esc(u.title)}</h3>${u.paras.map((p, i) => `<p>${u.labels ? `<span class="lab">${'ABCDEFGH'[i]}</span>` : ''}${esc(p)}</p>`).join('')}<p class="mute" style="font-size:13px">Practice text written for this app.</p></div>`;
  if (u.lines) left = `<div class="player"><button data-act="play" data-id="${u.id}" id="pb">▶ Écouter</button>
   <div class="wave" id="wave">${Array.from({length:26}, (_, i) => `<i style="height:${30 + ((i * 37) % 70)}%;animation-delay:${(i % 7) * .1}s"></i>`).join('')}</div>
   <select id="rate" aria-label="Speed" style="min-height:44px;border-radius:10px;border:0;padding:0 8px;color:#0b5e48"><option value="${u.rate || 1}">Normal</option><option value="0.8">Slower</option></select>
   <span id="pc" style="font-weight:600">${plays[u.id] || 0} / 2</span></div>
   ${tts ? '' : '<p class="flag">This browser has no speech voice. Open the app in Safari or read the transcript.</p>'}
   <details style="margin-top:14px"><summary>Transcription (after you answer)</summary>${u.lines.map(l => `<p><b>${u.lines.length > 1 ? (l.s === 'A' ? 'A :' : 'B :') : ''}</b> ${esc(l.t)}</p>`).join('')}</details>`;
  const tasks = u.tasks.map((t, ti) => `<div style="margin-top:${ti ? 32 : 0}px"><h3>${esc(t.title)}</h3><p class="mute" style="margin-top:0">${esc(t.instr)}</p>${t.items.map((it, i) => itemHTML(it, `${id}-${ti}-${i}`)).join('')}</div>`).join('');
  return `<section class="band"><div class="w">
  <button class="back" data-act="go" data-to="${u.back || u.sec}">← ${esc(u.topic || SEC[u.sec])}</button>
  <h2>${esc(u.title)}</h2><p class="mute">${esc(u.sub || '')}${u.level ? ' · ' + esc(u.level) : ''}</p>
  ${left ? `<div class="two"><div class="textcol">${left}</div><div>${tasks}</div></div>` : tasks}
  <div class="score"><button class="pri" data-act="check" data-id="${id}">Vérifier</button><button data-act="reset">Recommencer</button><span class="big" id="sc"></span></div>
  </div></section>`;
}
function makeQuick() {
  const all = FR.liuSets.flatMap(s => s.items);
  U.quick = {id:'quick', title:'Quick round', sub:'5 random questions from all language-in-use sets', sec:'home', tasks:[{title:'Five questions', instr:'Mixed from every set.', items:shuffle(all).slice(0, 5)}]};
}
function grade(id) {
  const u = U[id]; let s = 0, n = 0;
  u.tasks.forEach((t, ti) => t.items.forEach((it, i) => {
    n++; const k = `${id}-${ti}-${i}`, fb = document.getElementById(k + '-fb');
    let ok = false, msg = '';
    if (it.k === 'mc' || it.k === 'tf') {
      const want = it.k === 'tf' ? (it.a ? 0 : 1) : it.a;
      const r = document.querySelector(`input[name="${k}"]:checked`);
      ok = !!r && +r.value === want;
      document.querySelectorAll(`input[name="${k}"]`).forEach(x => { const l = x.parentNode; l.classList.remove('good', 'wrong'); if (+x.value === want) l.classList.add('good'); else if (x.checked) l.classList.add('wrong'); });
      msg = it.k === 'tf' ? `Justification : « ${esc(it.j)} »` : esc(it.ex || '');
    } else if (it.k === 'in') {
      const v = document.getElementById(k).value;
      const exact = it.a.some(a => clean(a) === clean(v)), loose = it.a.some(a => norm(a) === norm(v));
      ok = v.trim() !== '' && (exact || loose);
      msg = (loose && !exact ? 'Right word, but check the accents. ' : '') + `Answer: <b>${esc(it.a[0])}</b>${it.a.length > 1 ? ' (also: ' + it.a.slice(1).map(esc).join(', ') + ')' : ''}. ${esc(it.ex || '')}`;
    } else if (it.k === 'sa') {
      const v = document.getElementById(k).value, words = v.trim().split(/\s+/).filter(Boolean).length;
      ok = v.trim() !== '' && words <= 4 && it.kw.some(w => norm(v).includes(norm(w)));
      msg = `Model answer: <b>${esc(it.m)}</b>` + (words > 4 ? ` · You used ${words} words, the limit is 4.` : '');
    }
    if (ok) s++;
    fb.innerHTML = `<span class="r ${ok ? 'ok' : 'ko'}">${ok ? 'Juste' : 'Pas tout à fait'}</span> · ${msg}`;
    fb.classList.add('show');
  }));
  const pc = Math.round(s / n * 100);
  if (id !== 'quick') { S.best[id] = Math.max(S.best[id] || 0, pc); save(); }
  document.getElementById('sc').textContent = `${s} / ${n}`;
}

/* ---------- speech ---------- */
const tts = 'speechSynthesis' in window;
let frV = [], plays = {};
const loadV = () => { if (!tts) return; const all = speechSynthesis.getVoices(); frV = all.filter(v => /^fr[-_]FR/i.test(v.lang)); if (!frV.length) frV = all.filter(v => /^fr/i.test(v.lang)); };
if (tts) { loadV(); try { speechSynthesis.onvoiceschanged = loadV; } catch (e) {} }
function speak(lines, rate, done) {
  if (!tts) return;
  speechSynthesis.cancel();
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.t);
    u.lang = 'fr-FR'; u.rate = rate;
    const two = frV.length > 1, v = l.s === 'B' && two ? frV[1] : frV[0];
    if (v) u.voice = v;
    u.pitch = l.s === 'B' && !two ? 1.3 : 1;
    if (i === lines.length - 1) { u.onend = done; u.onerror = done; }
    speechSynthesis.speak(u);
  });
}
let NUM = null;
function genNum() {
  const t = rand(4), p2 = x => String(x).padStart(2, '0');
  if (t === 0) { const n = 60 + rand(40); return {say:String(n), ans:[String(n)]}; }
  if (t === 1) { const y = 1950 + rand(80); return {say:String(y), ans:[String(y)]}; }
  if (t === 2) { const h = rand(24), m = rand(12) * 5; return {say:`${h} heures ${m || ''}`, ans:[`${h}${p2(m)}`, ...(m ? [] : [String(h)])], show:`${h}h${p2(m)}`}; }
  const e = 2 + rand(90), c = [0, 20, 50, 80, 90, 95][rand(6)];
  return {say:`${e} euros ${c || ''}`, ans:c ? [`${e}${c}`] : [String(e), `${e}00`], show:c ? `${e},${c} €` : `${e} €`};
}

/* ---------- writing ---------- */
const W = {pid:null, left:null, run:false, h:null};
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const CONN = ["cependant","pourtant","néanmoins","toutefois","en revanche","de plus","en outre","par ailleurs","donc","ainsi","c'est pourquoi","par conséquent","car","puisque","étant donné que","grâce à","à cause de","bien que","alors que","tandis que","malgré","certes","par exemple","notamment","en conclusion","pour conclure","en somme","tout d'abord","d'abord","ensuite","enfin","afin de","pour que","afin que","d'une part","d'autre part","en effet","selon moi","à mon avis","dans la mesure où","si bien que","non seulement"];
const RULES = [
  [/\b(je suis|tu es|il est|elle est) \d+ ans/i, "Age uses avoir: j'ai 17 ans."],
  [/\bsi (je |j'|tu |il |elle |on |nous |vous |ils |elles )\S*(rais|rait|rions|riez|raient)\b/i, "No conditional after si: si j'avais…, je ferais…"],
  [/\bplus (mieux|bon|bonne|bons|bonnes)\b/i, "Use mieux / meilleur(e) alone."],
  [/\b(beaucoup|peu|trop|assez) des\b/i, "Quantity + de: beaucoup de…"],
  [/\b(pense|crois|trouve) qu(e |')\S+ (soit|soient|ait|aient|fasse|fassent|puisse|puissent|aille)\b/i, "je pense que takes the indicatif. The subjonctif is only for je ne pense pas que."],
  [/\bbien qu(e |')\S+ (est|sont|a|ont|va|vont|fait|peut)\b/i, "bien que + subjonctif: bien qu'il soit…"],
  [/\bil faut qu(e |')\S+ (est|es|a|as|fais|fait|vas|va|peux|peut|vais)\b/i, "il faut que + subjonctif: que tu fasses, qu'il soit…"],
  [/\bd[ée]pend(s|ent)? (sur|à)\s/i, "dépendre DE."],
  [/\bau (France|Autriche|Allemagne|Italie|Espagne|Suisse|Belgique|Angleterre|Chine|Russie|Grèce)\b/i, "Feminine country → en (en Autriche)."],
  [/\ben (Canada|Japon|Portugal|Mexique|Brésil|Maroc|Danemark|Luxembourg|Kazakhstan)\b/i, "Masculine country → au (au Canada)."],
  [/\bvisit\S* (mon|ma|mes|ton|ta|tes|son|sa|ses|nos|leurs?) (grand|ami|copain|copine|parents|famille|cousin|tante|oncle|fr|s)/i, "For people: rendre visite à…"],
  [/\b(la|une) (problème|système|thème|programme|climat)\b/i, "These are masculine: le problème, le système…"],
  [/\b(le|un) (plage|page|image)\b/i, "These -age words are feminine: la plage, la page, l'image."],
  [/\btout le monde (sont|ont|pensent|font|veulent|peuvent)\b/i, "tout le monde + singular verb (tout le monde pense)."],
  [/\bje me rappelle de\b/i, "se rappeler qqch (no de), or se souvenir de."],
  [/\b(pas|sais|comprends|demande|explique|dis) qu'est-ce qu/i, "Inside a sentence use ce que: je ne sais pas ce que…"],
  [/\bactuellement\b/i, "actuellement = currently. If you mean 'actually', write en fait."],
  [/\bquand (je|tu|il|elle|on|nous) (suis|es|est|sommes|ai|as|a|avons|vais|vas|va|finis|finit) /i, "Future action? French uses the futur after quand: quand je serai…, quand j'aurai…"],
  [/\b(ne|n')\s?\S+ pas (un|une|des|du|de la) /i, "After a negation: pas de (except after être)."]
];
function checkText() {
  const p = FR.prompts.find(x => x.id === W.pid), t = $('#draft').value, lo = ' ' + t.toLowerCase().replace(/[’]/g, "'") + ' ';
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  const target = parseInt(p.words.replace(/\D/g, ''), 10) || 0;
  const paras = t.split(/\n\s*\n/).filter(x => x.trim()).length;
  const found = CONN.filter(c => new RegExp("(^|[^a-zà-ÿ'])" + c.replace(/'/g, "'") + "([^a-zà-ÿ]|$)", 'i').test(lo));
  const flags = [];
  RULES.forEach(([re, m]) => { const x = lo.match(re); if (x) { if (/pas (un|une|des|du|de la)/.test(x[0]) && /\b(est|était|sont|c'est|ce n'est|serait)\b/.test(x[0])) return; flags.push(`<div class="flag"><b>« ${esc(x[0].trim())} »</b> → ${esc(m)}</div>`); } });
  const has = {
    subjonctif: /\b(il faut qu|bien qu|pour qu|afin qu|avant qu|à moins qu|il est important qu|je veux qu|ne pense pas qu)/i.test(lo),
    conditionnel: /\b\S+(rais|rait|rions|riez|raient)\b/i.test(lo),
    'dont / où': /\b(dont)\b| où /i.test(lo),
    'y / en': /\b(j'y|j'en|il y en|on y|on en|nous y|nous en|en a |en ai |y a pas|y vais|y pense)/i.test(lo),
    'gérondif': /\ben \S+ant\b/i.test(lo)
  };
  const tuv = /\b(tu|ton|ta|tes|toi|te)\b/i.test(lo) && /\bvous\b/i.test(lo);
  const tres = (lo.match(/\btrès\b/g) || []).length, mais = (lo.match(/\bmais\b/g) || []).length;
  let h = `<div class="stat"><span><span class="n">${words}</span> <span class="mute">/ ${esc(p.words)} words</span></span><span><span class="n">${paras}</span> <span class="mute">paragraphs</span></span><span><span class="n">${found.length}</span> <span class="mute">connectors</span></span></div>`;
  if (target && words < target * 0.85) h += `<div class="flag">A bit short for ${esc(p.words)} words.</div>`;
  if (target && words > target * 1.2) h += `<div class="flag">Over the range. Cut repetition rather than content points.</div>`;
  if (paras < 3) h += `<div class="flag">Use one paragraph per content point (blank line between them).</div>`;
  h += `<div class="flag ${found.length >= 6 ? 'g' : ''}">${found.length ? 'Connectors used: ' + found.map(esc).join(', ') + '.' : 'No connectors found yet.'}${found.length < 6 ? ' Aim for at least 6 different ones (see the phrase bank).' : ''}</div>`;
  const missing = Object.keys(has).filter(k => !has[k]);
  h += `<div class="flag ${missing.length ? '' : 'g'}">${missing.length ? 'B2 structures you could add: ' + missing.join(', ') + '.' : 'Nice range: subjonctif, conditionnel, relatives, y/en and gérondif all spotted.'}</div>`;
  if (tuv) h += `<div class="flag">You use both tu and vous forms. Pick one register for the reader, unless you are addressing readers in general.</div>`;
  if (tres > 3) h += `<div class="flag">« très » ${tres} times. Try essentiel, extrêmement, particulièrement.</div>`;
  if (mais > 3) h += `<div class="flag">« mais » ${mais} times. Swap some for cependant, en revanche, pourtant.</div>`;
  h += flags.length ? `<h3 style="margin-top:14px">Possible mistakes</h3>${flags.join('')}` : `<div class="flag g">No classic trap spotted. This checker only knows common errors, so still reread for agreement and accents.</div>`;
  $('#wres').innerHTML = h;
}
function tick() {
  if (W.left > 0) W.left--;
  const el = $('#tm'); if (el) el.textContent = mmss(W.left);
  if (W.left <= 0) { clearInterval(W.h); W.run = false; const b = $('#tbtn'); if (b) b.textContent = "Time's up"; }
}

/* ---------- router & events ---------- */
const V = {home, langue, lecture, ecoute, ecriture, vocab, themes, examen};
setInterval(() => { const el = $('#mt'); if (el && S.mock && S.mock.end) { const s = Math.max(0, Math.round((S.mock.end - Date.now()) / 1000)); el.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; } }, 1000);
function route() {
  const h = location.hash.slice(1) || 'home';
  if (tts) speechSynthesis.cancel();
  let v = h;
  if (h.startsWith('s-')) { app.innerHTML = runner(h.slice(2)); v = (U[h.slice(2)] || {}).sec; }
  else if (h.startsWith('t-')) { app.innerHTML = topicPage(h.slice(2)); v = 'themes'; }
  else if (h.startsWith('d-')) { app.innerHTML = deck(h.slice(2)); v = 'vocab'; }
  else app.innerHTML = (V[h] || home)();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  window.scrollTo(0, 0);
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id;
  if (a === 'go') go(b.dataset.to);
  else if (a === 'open') go('s-' + id);
  else if (a === 'quick') { makeQuick(); go('s-quick'); }
  else if (a === 'check') grade(id);
  else if (a === 'reset') { if (location.hash === '#s-quick') makeQuick(); route(); }
  else if (a === 'play') {
    const u = U[id], wave = $('#wave');
    if (tts && speechSynthesis.speaking) { speechSynthesis.cancel(); wave.classList.remove('on'); b.textContent = '▶ Écouter'; return; }
    plays[id] = (plays[id] || 0) + 1; $('#pc').textContent = `${plays[id]} / 2${plays[id] > 2 ? ' (extra)' : ''}`;
    wave.classList.add('on'); b.textContent = '■ Stop';
    speak(u.lines, +$('#rate').value, () => { wave.classList.remove('on'); b.textContent = '▶ Écouter'; });
  }
  else if (a === 'numplay') { if (!NUM) NUM = genNum(); speak([{s:'A', t:NUM.say}], 0.95); }
  else if (a === 'numcheck') {
    if (!NUM) return; const v = $('#numin').value.replace(/\D/g, '');
    const ok = NUM.ans.includes(v), fb = $('#numfb');
    fb.innerHTML = `<span class="r ${ok ? 'ok' : 'ko'}" style="font-weight:700;color:var(--${ok ? 'ok' : 'bad'})">${ok ? 'Juste' : 'Non'}</span> · it was <b>${esc(NUM.show || NUM.ans[0])}</b>. Press ▶ for the next one.`;
    NUM = null; $('#numin').value = '';
  }
  else if (a === 'deck') go('d-' + id);
  else if (a === 'flip') { D.show = !D.show; $('#card').innerHTML = cardHTML(FR.decks.find(x => x.id === D.id)); }
  else if (a === 'got' || a === 'again') {
    const d = FR.decks.find(x => x.id === D.id);
    if (a === 'got') { if (!S.known[d.id + ':' + D.ord[D.i]]) D.got++; S.known[d.id + ':' + D.ord[D.i]] = 1; save(); }
    else { delete S.known[d.id + ':' + D.ord[D.i]]; save(); D.ord.push(D.ord[D.i]); }
    D.i++; D.show = false; $('#card').innerHTML = cardHTML(d);
  }
  else if (a === 'say') { const d = FR.decks.find(x => x.id === D.id); speak([{s:'A', t:d.c[D.ord[D.i]][0]}], 0.9); }
  else if (a === 'rev') { D.rev = !D.rev; D.show = false; const d = FR.decks.find(x => x.id === D.id); D.id = null; newRound(d); route(); }
  else if (a === 'restart') { const d = FR.decks.find(x => x.id === D.id); newRound(d); route(); }
  else if (a === 'prompt') { clearInterval(W.h); W.run = false; W.pid = id; W.left = null; if (location.hash !== '#ecriture') go('ecriture'); else route(); }
  else if (a === 'tstart') {
    const p = FR.prompts.find(x => x.id === W.pid); if (W.left == null) W.left = p.min * 60;
    if (W.run) { clearInterval(W.h); W.run = false; b.textContent = 'Resume'; }
    else if (W.left > 0) { W.h = setInterval(tick, 1000); W.run = true; b.textContent = 'Pause'; }
  }
  else if (a === 'treset') { clearInterval(W.h); W.run = false; W.left = null; route(); }
  else if (a === 'wcheck') checkText();
  else if (a === 'mstart') { S.mock.end = Date.now() + 3 * 3600 * 1000; save(); route(); }
  else if (a === 'mnew') { buildMock(); route(); }
});
let dt;
app.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'tq') $('#traps').innerHTML = trapsHTML(t.value);
  else if (t.id === 'vq') {
    const n = norm(t.value), r = $('#vres');
    if (!n) { r.innerHTML = '<p class="mute" style="margin:0">Type to search.</p>'; return; }
    const hits = FR.decks.flatMap(d => d.c.filter(c => norm(c[0] + ' ' + c[1]).includes(n)).map(c => [c, d.n])).slice(0, 40);
    r.innerHTML = hits.length ? hits.map(([c, dn]) => `<div class="kv"><span class="w1">${esc(c[0])}</span><span>${esc(c[1])} <span class="chip">${esc(dn)}</span></span></div>`).join('') : '<p class="mute" style="margin:0">Nothing found.</p>';
  }
  else if (t.id === 'draft') {
    const w = t.value.trim() ? t.value.trim().split(/\s+/).length : 0; $('#wc').textContent = w;
    clearTimeout(dt); dt = setTimeout(() => { S.drafts[W.pid] = t.value; save(); }, 400);
  }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'numin') { e.preventDefault(); app.querySelector('[data-act=numcheck]').click(); } });
window.addEventListener('hashchange', route);
const _r = route;
route();
const wc = $('#draft'); if (wc) $('#wc').textContent = wc.value.trim() ? wc.value.trim().split(/\s+/).length : 0;
window.addEventListener('hashchange', () => { const d = $('#draft'); if (d) $('#wc').textContent = d.value.trim() ? d.value.trim().split(/\s+/).length : 0; });

try { if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
