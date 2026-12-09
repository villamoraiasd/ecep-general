/* Estudio ECEP · Básica Generalista — app de una sola página, sin dependencias */
(function () {
  'use strict';
  const D = window.ECEP;
  const $app = document.getElementById('app');
  const LET = ['A', 'B', 'C', 'D'];
  const KEY = 'ecep-bg-v1';

  // ---------- datos ----------
  const temas = D.temas;
  const temaById = Object.fromEntries(temas.map(t => [t.id, t]));
  const preguntas = D.preguntas.filter(q => temaById[q.t]);
  const qById = Object.fromEntries(preguntas.map(q => [q.id, q]));
  const domOf = q => temaById[q.t].d;
  const propias = preguntas.filter(q => !q.real);
  const reales = preguntas.filter(q => q.real);

  // ---------- almacenamiento ----------
  function load() {
    try { return Object.assign({ attempts: [], qstats: {}, studied: {} }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return { attempts: [], qstats: {}, studied: {} }; }
  }
  let S = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  // ---------- utilidades ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => b ? Math.round(100 * a / b) : null;
  const lvl = p => p == null ? 'none' : p < 50 ? 'bad' : p < 75 ? 'mid' : 'ok';
  const fmtT = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const fmtD = t => new Date(t).toLocaleString('es-CL', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  const html = (strings, ...vals) => strings.reduce((o, s, i) => o + s + (i < vals.length ? vals[i] : ''), '');

  // estadísticas por tema/dominio a partir de qstats
  function temaStats(tid) {
    let seen = 0, right = 0;
    preguntas.forEach(q => { if (q.t === tid && S.qstats[q.id]) { seen += S.qstats[q.id].seen; right += S.qstats[q.id].right; } });
    return { seen, right, p: pct(right, seen) };
  }
  function domStats(d) {
    let seen = 0, right = 0;
    temas.filter(t => t.d === d).forEach(t => { const s = temaStats(t.id); seen += s.seen; right += s.right; });
    return { seen, right, p: pct(right, seen) };
  }
  function weakTemas(n) {
    return temas.map(t => Object.assign({ t }, temaStats(t.id)))
      .filter(x => x.seen >= 2)
      .sort((a, b) => a.p - b.p || b.seen - a.seen)
      .slice(0, n);
  }

  // ---------- armado de pruebas ----------
  function pickBalanced(pool, n, exclude) {
    const ex = new Set(exclude || []);
    pool = pool.filter(q => !ex.has(q.id));
    // prioriza preguntas menos vistas y falladas
    const score = q => { const s = S.qstats[q.id]; return (s ? s.seen * 2 - (s.lastOk ? 0 : 3) : -1) + Math.random() * 3; };
    return pool.sort((a, b) => score(a) - score(b)).slice(0, n);
  }

  function buildEnsayo() {
    // 3 a 5 preguntas reales; las que ya se repitieron entre años tienen más probabilidad
    const nReal = 3 + Math.floor(Math.random() * 3);
    const weighted = [];
    reales.forEach(q => { const w = 1 + (q.rep ? q.rep.length * 2 : 0); for (let i = 0; i < w; i++) weighted.push(q); });
    const chosenReal = [];
    for (const q of shuffle(weighted)) { if (chosenReal.length >= nReal) break; if (!chosenReal.includes(q)) chosenReal.push(q); }
    const perDom = { L: 15, M: 15, H: 15, C: 15 };
    chosenReal.forEach(q => perDom[domOf(q)]--);
    let list = chosenReal.slice();
    Object.keys(perDom).forEach(d => {
      list = list.concat(pickBalanced(propias.filter(q => domOf(q) === d), perDom[d], list.map(q => q.id)));
    });
    if (list.length < 60) list = list.concat(pickBalanced(propias, 60 - list.length, list.map(q => q.id)));
    // orden como la prueba real: agrupadas por dominio
    const ord = { H: 0, C: 1, M: 2, L: 3 };
    list = shuffle(list).sort((a, b) => ord[domOf(a)] - ord[domOf(b)]);
    return { mode: 'ensayo', title: 'Ensayo completo (60 preguntas)', qs: list.map(q => q.id), feedback: false, limit: 150 * 60 };
  }

  function buildMini(opt) {
    let pool, title;
    if (opt.tema) { pool = propias.concat(reales).filter(q => q.t === opt.tema); title = 'Mini prueba: ' + temaById[opt.tema].titulo; }
    else if (opt.dom) { pool = propias.filter(q => domOf(q) === opt.dom); title = 'Mini prueba: ' + D.dominios[opt.dom].nombre; }
    else if (opt.weak) {
      const w = weakTemas(4).map(x => x.t.id);
      pool = w.length ? preguntas.filter(q => w.includes(q.t)) : propias;
      title = 'Mini prueba: mis puntos débiles';
    } else { pool = propias; title = 'Mini prueba mixta'; }
    const n = opt.n || 10;
    return { mode: 'mini', title, qs: shuffle(pickBalanced(pool, n)).map(q => q.id), feedback: true };
  }

  function buildReales(year) {
    const pool = year ? reales.filter(q => q.year === year || (q.rep || []).includes(year)) : reales;
    return { mode: 'reales', title: 'Preguntas reales' + (year ? ' ' + year : ''), qs: shuffle(pool).map(q => q.id), feedback: true };
  }

  function buildErrores() {
    const ids = Object.keys(S.qstats).filter(id => qById[id] && !S.qstats[id].lastOk);
    return { mode: 'errores', title: 'Repaso de mis errores', qs: shuffle(ids).slice(0, 20), feedback: true };
  }

  // ---------- estado de la prueba en curso ----------
  let Q = null; // {mode,title,qs,feedback,limit,i,ans:{},flag:{},start,done}
  let tick = null;

  function startQuiz(cfg) {
    if (!cfg.qs.length) { alertBox('No hay preguntas disponibles para esta opción todavía.'); return; }
    Q = Object.assign(cfg, { i: 0, ans: {}, flag: {}, start: Date.now() });
    // barajar alternativas de preguntas propias (las reales mantienen su orden original)
    Q.perm = {};
    Q.qs.forEach(id => { const q = qById[id]; Q.perm[id] = q.real || q.fijo ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]); });
    location.hash = '#/quiz';
  }

  function finishQuiz() {
    if (!Q) return;
    clearInterval(tick);
    const answers = Q.qs.map(id => {
      const ch = Q.ans[id];
      const ok = ch === qById[id].a;
      return { qid: id, chosen: ch == null ? null : ch, ok };
    });
    answers.forEach(a => {
      // en el ensayo, una pregunta sin responder cuenta como error; en práctica se ignora
      if (a.chosen == null && Q.mode !== 'ensayo') return;
      const s = S.qstats[a.qid] || (S.qstats[a.qid] = { seen: 0, right: 0, lastOk: false });
      s.seen++; if (a.ok) s.right++; s.lastOk = a.ok;
    });
    if (Q.mode !== 'ensayo') answers.splice(0, answers.length, ...answers.filter(a => a.chosen != null));
    const att = {
      id: Date.now().toString(36), date: Date.now(), mode: Q.mode, title: Q.title,
      total: answers.length, correct: answers.filter(a => a.ok).length,
      dur: Math.round((Date.now() - Q.start) / 1000), answers
    };
    S.attempts.push(att); save();
    Q = null;
    location.hash = '#/resultado/' + att.id;
  }

  // ---------- vistas ----------
  function setNav(r) {
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  }

  function alertBox(msg) { window.alert(msg); }

  function viewHome() {
    setNav('');
    const tot = Object.values(S.qstats).reduce((o, s) => ({ seen: o.seen + s.seen, right: o.right + s.right }), { seen: 0, right: 0 });
    const p = pct(tot.right, tot.seen);
    const studied = Object.keys(S.studied).filter(k => S.studied[k] && temaById[k]).length;
    const last = S.attempts.slice(-1)[0];
    const weak = weakTemas(3);
    $app.innerHTML = html`
      <h1>Prepárate para la ECEP</h1>
      <p class="sub">Educación Básica Generalista (primer ciclo). Material ordenado según el temario oficial 2026: Lenguaje, Matemática, Historia y Ciencias Naturales.</p>
      <div class="grid g4">
        <div class="card"><div class="muted small">Logro general</div><div class="big">${p == null ? '—' : p + '%'}</div><div class="muted small">${tot.seen} respuestas</div></div>
        <div class="card"><div class="muted small">Temas estudiados</div><div class="big">${studied}/${temas.length}</div><div class="muted small">marcados como leídos</div></div>
        <div class="card"><div class="muted small">Pruebas rendidas</div><div class="big">${S.attempts.length}</div><div class="muted small">${last ? 'última: ' + fmtD(last.date) : 'aún ninguna'}</div></div>
        <div class="card"><div class="muted small">Banco de preguntas</div><div class="big">${preguntas.length}</div><div class="muted small">${reales.length} reales · ${propias.length} de práctica</div></div>
      </div>
      <h2>¿Qué hago hoy?</h2>
      <div class="grid g3">
        <a class="card dom" href="#/estudio" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">📚 Estudiar</h3><p class="muted small">Lee la materia por eje temático, con claves y trampas típicas de la prueba.</p></a>
        <a class="card dom" href="#/practica" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">📝 Practicar</h3><p class="muted small">Ensayo completo de 60 preguntas, mini pruebas de 10, preguntas reales o repaso de errores.</p></a>
        <a class="card dom" href="#/estadisticas" style="text-decoration:none;color:inherit"><h3 style="margin-top:0">📊 Ver mi avance</h3><p class="muted small">Descubre qué ejes y temas necesitas reforzar.</p></a>
      </div>
      ${weak.length ? html`<h2>Para reforzar</h2><div class="card">${weak.map(w => meterRow(w.t, w)).join('')}
        <div class="row" style="margin-top:12px"><button class="btn pri" id="goWeak">Mini prueba de mis puntos débiles</button></div></div>` : ''}
    `;
    const gw = document.getElementById('goWeak'); if (gw) gw.onclick = () => startQuiz(buildMini({ weak: true }));
  }

  function meterRow(t, s) {
    return html`<div class="meter"><a href="#/estudio/${t.id}"><span class="dot dom-${t.d}" style="background:var(--${t.d})"></span> ${esc(t.titulo)}</a>
      <div class="track"><i class="lvl-${lvl(s.p)}" style="width:${s.p == null ? 0 : s.p}%"></i></div>
      <div class="v">${s.p == null ? '—' : s.p + '%'}</div></div>`;
  }

  function viewEstudio() {
    setNav('estudio');
    const groups = Object.keys(D.dominios).map(d => {
      const dom = D.dominios[d];
      const part = tipo => temas.filter(t => t.d === d && t.tipo === tipo).map(t => {
        const s = temaStats(t.id);
        return html`<a href="#/estudio/${t.id}"><span>${S.studied[t.id] ? '✅ ' : ''}${esc(t.titulo)}</span>${s.p == null ? '' : `<span class="tag ${s.p >= 75 ? 'ok' : s.p < 50 ? 'rep' : 'real'}">${s.p}%</span>`}</a>`;
      }).join('');
      return html`<div class="card dom dom-${d} toc"><h2 style="margin:0 0 4px">${esc(dom.nombre)}</h2>
        <div class="sec">${d}.1 Conocimientos de la asignatura</div>${part('conocimiento')}
        <div class="sec">${d}.2 Enseñanza-aprendizaje (didáctica)</div>${part('didactica')}</div>`;
    }).join('');
    $app.innerHTML = html`<h1>Espacio de estudio</h1>
      <p class="sub">Organizado según el temario oficial ECEP 2026 de Educación Básica Generalista. Cada dominio tiene una parte de conocimientos de la asignatura y otra de didáctica.</p>
      <div class="box key"><b>¿Cómo es la prueba?</b>Alrededor de 60 preguntas de selección múltiple con 4 alternativas. La mayoría plantea una <b>situación de aula</b> y pregunta por la actividad, estrategia, indicador o retroalimentación <b>más adecuada</b>. Lee siempre el objetivo de aprendizaje que aparece en el enunciado: la respuesta correcta es la que se alinea exactamente con él.</div>
      <div class="grid g2">${groups}</div>`;
  }

  function viewTema(id) {
    setNav('estudio');
    const t = temaById[id];
    if (!t) { location.hash = '#/estudio'; return; }
    const idx = temas.indexOf(t), prev = temas[idx - 1], next = temas[idx + 1];
    const nq = preguntas.filter(q => q.t === id).length;
    const s = temaStats(id);
    $app.innerHTML = html`
      <div class="row small"><a href="#/estudio">← Estudio</a><span class="muted">/ ${esc(D.dominios[t.d].nombre)} · ${t.tipo === 'didactica' ? 'Didáctica' : 'Conocimientos'}</span></div>
      <div class="card dom dom-${t.d} lesson" style="margin-top:10px">
        <h1>${esc(t.titulo)}</h1>
        <p class="muted" style="margin-top:0">Temario: ${esc(t.temario)}</p>
        ${t.html}
        <div class="row" style="margin-top:22px;border-top:1px solid var(--line);padding-top:16px">
          <label class="chk"><input type="checkbox" id="chkStudied" ${S.studied[id] ? 'checked' : ''}> Ya estudié este tema</label>
          <span class="sp"></span>
          <span class="muted small">${nq} preguntas · ${s.p == null ? 'sin intentos' : 'logro ' + s.p + '%'}</span>
          <button class="btn pri" id="goMini" ${nq ? '' : 'disabled'}>Mini prueba de este tema</button>
        </div>
      </div>
      <div class="row" style="margin-top:14px">
        ${prev ? `<a class="btn" href="#/estudio/${prev.id}">← ${esc(prev.titulo)}</a>` : ''}<span class="sp"></span>
        ${next ? `<a class="btn" href="#/estudio/${next.id}">${esc(next.titulo)} →</a>` : ''}
      </div>`;
    document.getElementById('chkStudied').onchange = e => { S.studied[id] = e.target.checked; save(); };
    document.getElementById('goMini').onclick = () => startQuiz(buildMini({ tema: id, n: Math.min(10, nq) }));
    window.scrollTo(0, 0);
  }

  function viewPractica() {
    setNav('practica');
    const years = [...new Set(reales.flatMap(q => [q.year].concat(q.rep || [])))].sort();
    const nErr = Object.keys(S.qstats).filter(id => qById[id] && !S.qstats[id].lastOk).length;
    $app.innerHTML = html`<h1>Pruebas y ensayos</h1>
      <p class="sub">Elige cómo practicar. En las mini pruebas ves la respuesta correcta y la explicación al instante; en el ensayo, solo al final, como en la prueba real.</p>
      <div class="grid g2">
        <div class="card"><h3 style="margin-top:0">🎯 Ensayo completo</h3>
          <p class="small muted">60 preguntas de los 4 dominios, con 2 h 30 min de tiempo (igual que la prueba). Incluye entre 3 y 5 preguntas reales de años anteriores, porque en la prueba real suelen repetirse algunas. Las que ya se repitieron entre años salen con más frecuencia.</p>
          <button class="btn pri" id="goEnsayo">Comenzar ensayo</button></div>
        <div class="card"><h3 style="margin-top:0">⚡ Mini prueba (10 preguntas)</h3>
          <div class="row"><select id="miniDom"><option value="">Mixta (todos los dominios)</option>
            ${Object.keys(D.dominios).map(d => `<option value="${d}">${esc(D.dominios[d].nombre)}</option>`).join('')}
            <option value="weak">Mis puntos débiles</option></select>
            <button class="btn pri" id="goMini">Comenzar</button></div>
          <p class="small muted">También puedes hacer una mini prueba de un tema específico desde el Espacio de estudio.</p></div>
        <div class="card"><h3 style="margin-top:0">🏛️ Preguntas reales</h3>
          <p class="small muted">${reales.length} preguntas transcritas de las pruebas ECEP publicadas por el CPEIP. Las marcadas como <span class="tag rep">Repetida</span> aparecieron en más de un año.</p>
          <div class="row"><select id="realYear"><option value="">Todos los años</option>${years.map(y => `<option>${y}</option>`).join('')}</select>
            <button class="btn pri" id="goReales">Practicar</button></div></div>
        <div class="card"><h3 style="margin-top:0">🔁 Repaso de errores</h3>
          <p class="small muted">Vuelve a responder las preguntas que fallaste la última vez que las viste. Tienes <b>${nErr}</b> pendientes.</p>
          <button class="btn pri" id="goErr" ${nErr ? '' : 'disabled'}>Repasar</button></div>
      </div>`;
    document.getElementById('goEnsayo').onclick = () => startQuiz(buildEnsayo());
    document.getElementById('goMini').onclick = () => { const v = document.getElementById('miniDom').value; startQuiz(buildMini(v === 'weak' ? { weak: true } : v ? { dom: v } : {})); };
    document.getElementById('goReales').onclick = () => startQuiz(buildReales(document.getElementById('realYear').value));
    document.getElementById('goErr').onclick = () => startQuiz(buildErrores());
  }

  function renderStem(q) {
    let s = '';
    if (q.ctx) s += `<span class="ctx">${q.ctx}</span>`;
    return s + q.q;
  }

  function viewQuiz() {
    setNav('practica');
    if (!Q) { location.hash = '#/practica'; return; }
    const id = Q.qs[Q.i], q = qById[id], perm = Q.perm[id];
    const answered = Q.ans[id] != null;
    const reveal = Q.feedback && answered;
    const t = temaById[q.t];
    const nAns = Object.keys(Q.ans).length;
    const tags = [`<span class="tag" style="background:var(--${t.d});color:#fff">${esc(D.dominios[t.d].corto)}</span>`];
    if (q.real) tags.push(`<span class="tag real">Real ECEP ${q.year}${q.n ? ' · P' + q.n : ''}</span>`);
    if (q.rep && q.rep.length) tags.push(`<span class="tag rep">Repetida en ${q.rep.join(', ')}</span>`);
    $app.innerHTML = html`
      <div class="qhead"><b>${esc(Q.title)}</b><span class="sp"></span>
        ${Q.limit ? `<span class="timer" id="timer"></span>` : ''}
        <span class="muted small">Pregunta ${Q.i + 1} de ${Q.qs.length}</span></div>
      <div class="bar"><i style="width:${100 * (Q.feedback ? Q.i + (answered ? 1 : 0) : nAns) / Q.qs.length}%"></i></div>
      <div class="card" style="margin-top:14px">
        <div class="row" style="margin-bottom:10px">${tags.join('')}<span class="sp"></span><span class="muted small">${esc(t.titulo)}</span></div>
        <div class="stem">${renderStem(q)}</div>
        <div class="opts">${perm.map((oi, k) => {
          let cls = '';
          if (reveal) { if (oi === q.a) cls = 'right'; else if (oi === Q.ans[id]) cls = 'wrong'; }
          else if (Q.ans[id] === oi) cls = 'sel';
          return `<button class="opt ${cls}" data-o="${oi}" ${reveal ? 'disabled' : ''}><span class="l">${LET[k]}</span><span>${q.o[oi]}</span></button>`;
        }).join('')}</div>
        ${reveal ? `<div class="expl ${Q.ans[id] === q.a ? 'ok' : 'bad'}"><b>${Q.ans[id] === q.a ? '✔ ¡Correcto!' : '✘ Incorrecto. La respuesta es ' + LET[perm.indexOf(q.a)] + '.'}</b><div style="margin-top:6px">${q.e || ''}</div>
          <div class="small" style="margin-top:8px"><a href="#/estudio/${t.id}" target="_self">Repasar el tema: ${esc(t.titulo)}</a></div></div>` : ''}
        <div class="row" style="margin-top:18px">
          <button class="btn" id="prev" ${Q.i ? '' : 'disabled'}>← Anterior</button>
          ${!Q.feedback ? `<button class="btn sm" id="flag">${Q.flag[id] ? '★ Marcada' : '☆ Marcar para revisar'}</button>` : ''}
          <span class="sp"></span>
          ${Q.i < Q.qs.length - 1 ? `<button class="btn ${!Q.feedback || reveal ? 'pri' : ''}" id="next">Siguiente →</button>` : ''}
          <button class="btn ${Q.i === Q.qs.length - 1 ? 'pri' : ''}" id="fin">Terminar</button>
        </div>
        ${!Q.feedback ? `<div class="nav-dots">${Q.qs.map((qid, k) => `<button data-k="${k}" class="${Q.ans[qid] != null ? 'a' : ''} ${Q.flag[qid] ? 'flag' : ''} ${k === Q.i ? 'cur' : ''}">${k + 1}</button>`).join('')}</div>` : ''}
      </div>`;
    $app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      Q.ans[id] = +b.dataset.o;
      viewQuiz();
    });
    const go = k => { Q.i = k; viewQuiz(); window.scrollTo(0, 0); };
    document.getElementById('prev').onclick = () => go(Q.i - 1);
    const nx = document.getElementById('next'); if (nx) nx.onclick = () => go(Q.i + 1);
    const fl = document.getElementById('flag'); if (fl) fl.onclick = () => { Q.flag[id] = !Q.flag[id]; viewQuiz(); };
    $app.querySelectorAll('.nav-dots button').forEach(b => b.onclick = () => go(+b.dataset.k));
    document.getElementById('fin').onclick = () => {
      const left = Q.qs.length - Object.keys(Q.ans).length;
      if (left && !confirm(`Te quedan ${left} preguntas sin responder. ¿Terminar de todos modos?`)) return;
      finishQuiz();
    };
    if (Q.limit) {
      const upd = () => {
        const el = document.getElementById('timer'); if (!el || !Q) return;
        const rem = Q.limit - (Date.now() - Q.start) / 1000;
        el.textContent = '⏱ ' + fmtT(rem);
        el.style.color = rem < 600 ? 'var(--bad)' : '';
        if (rem <= 0) { alertBox('Se acabó el tiempo del ensayo.'); finishQuiz(); }
      };
      clearInterval(tick); upd(); tick = setInterval(upd, 1000);
    }
  }

  function viewResultado(aid) {
    setNav('practica');
    const att = S.attempts.find(a => a.id === aid);
    if (!att) { location.hash = '#/practica'; return; }
    const p = pct(att.correct, att.total);
    const byDom = {};
    att.answers.forEach(a => { const q = qById[a.qid]; if (!q) return; const d = domOf(q); byDom[d] = byDom[d] || { seen: 0, right: 0 }; byDom[d].seen++; if (a.ok) byDom[d].right++; });
    const byTema = {};
    att.answers.forEach(a => { const q = qById[a.qid]; if (!q) return; byTema[q.t] = byTema[q.t] || { seen: 0, right: 0 }; byTema[q.t].seen++; if (a.ok) byTema[q.t].right++; });
    const weak = Object.entries(byTema).map(([tid, s]) => ({ t: temaById[tid], seen: s.seen, right: s.right, p: pct(s.right, s.seen) })).filter(x => x.p < 60).sort((a, b) => a.p - b.p).slice(0, 5);
    $app.innerHTML = html`<h1>Resultado</h1><p class="sub">${esc(att.title)} · ${fmtD(att.date)} · ${fmtT(att.dur)}</p>
      <div class="grid g3">
        <div class="card"><div class="muted small">Respuestas correctas</div><div class="big">${att.correct}/${att.total}</div></div>
        <div class="card"><div class="muted small">Porcentaje de logro</div><div class="big" style="color:var(--${lvl(p) === 'ok' ? 'ok' : lvl(p) === 'mid' ? 'warn' : 'bad'})">${p}%</div></div>
        <div class="card"><div class="muted small">Reales acertadas</div><div class="big">${att.answers.filter(a => qById[a.qid] && qById[a.qid].real && a.ok).length}/${att.answers.filter(a => qById[a.qid] && qById[a.qid].real).length}</div></div>
      </div>
      <h2>Por dominio</h2><div class="card">${Object.keys(D.dominios).filter(d => byDom[d]).map(d => {
        const s = byDom[d], pp = pct(s.right, s.seen);
        return `<div class="meter"><span><span class="dot" style="background:var(--${d})"></span> ${esc(D.dominios[d].nombre)} <span class="muted small">(${s.right}/${s.seen})</span></span><div class="track"><i class="lvl-${lvl(pp)}" style="width:${pp}%"></i></div><div class="v">${pp}%</div></div>`;
      }).join('')}</div>
      ${weak.length ? `<h2>Temas a reforzar</h2><div class="card">${weak.map(w => meterRow(w.t, w)).join('')}</div>` : ''}
      <h2>Revisión pregunta por pregunta</h2>
      <div class="grid">${att.answers.map((a, k) => {
        const q = qById[a.qid]; if (!q) return '';
        const chosenTxt = a.chosen == null ? '<i>Sin responder</i>' : esc(stripTags(q.o[a.chosen]));
        return `<details class="card"><summary><b>${k + 1}.</b> ${a.ok ? '✔' : '✘'} <span class="muted small">${esc(temaById[q.t].titulo)}</span> ${q.real ? '<span class="tag real">Real</span>' : ''}</summary>
          <div class="stem" style="margin-top:10px">${renderStem(q)}</div>
          <p><b>Tu respuesta:</b> ${chosenTxt}<br><b>Correcta:</b> ${q.o[q.a]}</p>
          <div class="expl ${a.ok ? 'ok' : 'bad'}">${q.e || ''}</div></details>`;
      }).join('')}</div>
      <div class="row" style="margin-top:18px"><a class="btn pri" href="#/practica">Otra prueba</a><a class="btn" href="#/estadisticas">Ver estadísticas</a></div>`;
  }
  const stripTags = s => String(s).replace(/<[^>]+>/g, '');

  function viewStats() {
    setNav('estadisticas');
    const doms = Object.keys(D.dominios);
    const atts = S.attempts.slice().reverse();
    const ens = S.attempts.filter(a => a.mode === 'ensayo');
    const weak = weakTemas(6);
    const realSeen = reales.filter(q => S.qstats[q.id]);
    const realRight = realSeen.reduce((o, q) => o + S.qstats[q.id].right, 0), realTot = realSeen.reduce((o, q) => o + S.qstats[q.id].seen, 0);
    $app.innerHTML = html`<h1>Estadísticas</h1>
      <p class="sub">Tu avance según tus respuestas en todas las pruebas. Rojo: bajo 50 %. Amarillo: entre 50 y 74 %. Verde: 75 % o más.</p>
      ${!S.attempts.length ? `<div class="card empty">Aún no has rendido pruebas. <a href="#/practica">Haz tu primera mini prueba</a> y aquí verás tu avance.</div>` : ''}
      <h2>Por dominio</h2>
      <div class="grid g4">${doms.map(d => { const s = domStats(d); return `<div class="card dom dom-${d}"><div class="muted small">${esc(D.dominios[d].nombre)}</div><div class="big">${s.p == null ? '—' : s.p + '%'}</div><div class="muted small">${s.right}/${s.seen} correctas</div></div>`; }).join('')}</div>
      ${weak.length ? `<h2>Lo que más necesitas reforzar</h2><div class="card">${weak.map(w => meterRow(w.t, w)).join('')}
        <div class="row" style="margin-top:12px"><button class="btn pri" id="goWeak">Mini prueba de estos temas</button></div></div>` : ''}
      <h2>Por tema del temario</h2>
      ${doms.map(d => `<div class="card dom dom-${d}" style="margin-bottom:12px"><h3 style="margin-top:0">${esc(D.dominios[d].nombre)}</h3>${temas.filter(t => t.d === d).map(t => meterRow(t, temaStats(t.id))).join('')}</div>`).join('')}
      <h2>Conocimientos vs. didáctica</h2>
      <div class="card">${['conocimiento', 'didactica'].map(tp => {
        let seen = 0, right = 0; temas.filter(t => t.tipo === tp).forEach(t => { const s = temaStats(t.id); seen += s.seen; right += s.right; });
        const pp = pct(right, seen);
        return `<div class="meter"><span>${tp === 'conocimiento' ? 'Conocimientos de la asignatura' : 'Enseñanza-aprendizaje (didáctica)'}</span><div class="track"><i class="lvl-${lvl(pp)}" style="width:${pp || 0}%"></i></div><div class="v">${pp == null ? '—' : pp + '%'}</div></div>`;
      }).join('')}
      <div class="meter"><span>Preguntas reales</span><div class="track"><i class="lvl-${lvl(pct(realRight, realTot))}" style="width:${pct(realRight, realTot) || 0}%"></i></div><div class="v">${realTot ? pct(realRight, realTot) + '%' : '—'}</div></div></div>
      ${ens.length ? `<h2>Evolución en ensayos</h2><div class="card">${ens.map((a, k) => { const pp = pct(a.correct, a.total); return `<div class="meter"><span>Ensayo ${k + 1} <span class="muted small">${fmtD(a.date)}</span></span><div class="track"><i class="lvl-${lvl(pp)}" style="width:${pp}%"></i></div><div class="v">${pp}%</div></div>`; }).join('')}</div>` : ''}
      <h2>Historial</h2>
      <div class="card" style="overflow-x:auto">${atts.length ? `<table class="hist"><tr><th>Fecha</th><th>Prueba</th><th>Resultado</th><th>Tiempo</th><th></th></tr>${atts.map(a => `<tr><td>${fmtD(a.date)}</td><td>${esc(a.title)}</td><td><b>${pct(a.correct, a.total)}%</b> <span class="muted">(${a.correct}/${a.total})</span></td><td>${fmtT(a.dur)}</td><td><a href="#/resultado/${a.id}">Ver</a></td></tr>`).join('')}</table>` : '<div class="empty">Sin pruebas todavía.</div>'}</div>
      <h2>Respaldo de datos</h2>
      <div class="card"><p class="small muted" style="margin-top:0">Tus resultados se guardan solo en este navegador. Para pasarlos a otro computador o celular, exporta el archivo y luego impórtalo allá.</p>
        <div class="row"><button class="btn" id="exp">⬇ Exportar mis datos</button><label class="btn">⬆ Importar<input type="file" id="imp" accept=".json" hidden></label><span class="sp"></span><button class="btn" id="reset" style="color:var(--bad)">Borrar todo</button></div></div>`;
    const gw = document.getElementById('goWeak'); if (gw) gw.onclick = () => startQuiz(buildMini({ weak: true }));
    document.getElementById('exp').onclick = () => {
      const b = new Blob([JSON.stringify(S)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'ecep-mis-datos.json'; a.click();
    };
    document.getElementById('imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { try { const o = JSON.parse(t); if (!o.attempts) throw 0; S = Object.assign({ attempts: [], qstats: {}, studied: {} }, o); save(); viewStats(); alertBox('Datos importados.'); } catch (_) { alertBox('El archivo no es válido.'); } });
    };
    document.getElementById('reset').onclick = () => { if (confirm('¿Borrar todos tus resultados y avances? No se puede deshacer.')) { S = { attempts: [], qstats: {}, studied: {} }; save(); viewStats(); } };
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [r, arg] = h.split('/');
    if (r !== 'quiz') clearInterval(tick);
    if (r !== 'quiz' && Q && Q.mode === 'ensayo' && Object.keys(Q.ans).length) {
      // salir de un ensayo a medias: se mantiene en memoria hasta recargar
    }
    if (!r) viewHome();
    else if (r === 'estudio') arg ? viewTema(arg) : viewEstudio();
    else if (r === 'practica') viewPractica();
    else if (r === 'quiz') viewQuiz();
    else if (r === 'resultado') viewResultado(arg);
    else if (r === 'estadisticas') viewStats();
    else viewHome();
    if (r !== 'quiz') window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', e => { if (Q && Object.keys(Q.ans).length) { e.preventDefault(); e.returnValue = ''; } });
  route();
})();
