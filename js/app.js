/* app.js - screens and game flow.
   Screens: Home (#/), Map (#/map), Level (#/level/N), About (#/about). */
(function () {
  const { chapters, levels } = window.GAME_DATA;
  const app = document.getElementById('app');
  const hud = document.getElementById('hud');

  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const stageName = n => Art.stageFor(n).name;

  // ---------- HUD ----------
  function renderHUD() {
    const done = State.completed();
    hud.innerHTML = `
      <a class="brand" href="#/">💼 Business Life Simulation</a>
      <div class="hud-stats">
        <span title="Experience points">⭐ ${State.totalXP()} XP</span>
        <span title="Levels completed">📅 ${done}/100</span>
        <a class="btn small" href="#/map">Map</a>
      </div>`;
  }

  // ---------- HOME ----------
  function home() {
    const next = State.nextLevel(), started = State.completed() > 0;
    const finished = State.completed() >= 100;
    const lv = levels[next - 1];
    app.innerHTML = `
      <section class="card hero">
        <div class="art">${Art.scene(levels[started ? next - 1 : 0], 'confident')}</div>
        <h1>The Business Life Simulation</h1>
        <p class="lead">100 levels. 100 days. Start with a neighbourhood shop and finish by leading a company turnaround.</p>
        ${State.player ? `<p>Welcome back, <b>${esc(State.player)}</b>. You are a <b>${stageName(next)}</b>.</p>` :
        `<label class="field">Your name (optional)<input id="pname" maxlength="30" placeholder="e.g. Aarav"></label>`}
        <div class="row">
          <button class="btn primary" id="go">${finished ? 'Replay from the map' : started ? `Continue: Level ${next}` : 'Start Day 1'}</button>
          <a class="btn" href="#/map">Level map</a>
          <a class="btn" href="#/about">How to play</a>
        </div>
        ${started ? `<p class="muted">Next up: Level ${lv.n} – ${esc(lv.title)}</p>` : ''}
      </section>`;
    document.getElementById('go').onclick = () => {
      const p = document.getElementById('pname');
      if (p && p.value.trim()) State.setPlayer(p.value.trim());
      location.hash = finished ? '#/map' : '#/level/' + next;
    };
  }

  // ---------- ABOUT ----------
  function about() {
    app.innerHTML = `
      <section class="card">
        <h1>How to play</h1>
        <ul class="plain">
          <li><b>Each level is one day.</b> Read the story, learn the idea, then solve three challenges.</li>
          <li><b>Write your own answer first.</b> Then reveal the suggested decision and honestly rate yourself: got it, partly, or missed.</li>
          <li><b>Earn up to 100 XP per level:</b> 30 for each challenge (15 if partly) + 10 for a short reflection.</li>
          <li><b>Mastery</b> = at least 2 of 3 challenges solved. You can replay any level to improve your score.</li>
          <li><b>Progress</b> is saved in your browser. Boss levels (every 10th) close each chapter.</li>
        </ul>
        <p class="muted">Business decisions depend on context. The suggested decisions show a strong answer for the facts given, not a universal rule. Real tax, legal and investment choices need current official guidance and qualified professionals.</p>
        <a class="btn" href="#/">Back</a>
      </section>`;
  }

  // ---------- MAP ----------
  function map() {
    let html = `<section class="card"><h1>Level map</h1><p class="muted">${State.masteredCount()} mastered · ${State.completed()} completed · ${State.totalXP()} XP</p></section>`;
    chapters.forEach((name, ci) => {
      html += `<section class="card"><h2>Chapter ${ci + 1}: ${esc(name)}</h2><div class="grid">`;
      for (let i = ci * 10 + 1; i <= ci * 10 + 10; i++) {
        const lv = levels[i - 1], s = State.level(i), open = State.isUnlocked(i);
        const cls = ['tile', s ? (s.mastered ? 'mastered' : 'done') : '', open ? '' : 'locked', lv.boss ? 'boss' : ''].join(' ');
        html += open
          ? `<a class="${cls}" href="#/level/${i}" title="${esc(lv.title)}"><b>${i}</b><small>${lv.boss ? '👑' : s ? (s.mastered ? '★' : '✓') : ''}</small></a>`
          : `<span class="${cls}" title="Locked: finish level ${i - 1}"><b>${i}</b><small>🔒</small></span>`;
      }
      html += '</div></section>';
    });
    app.innerHTML = html;
  }

  // ---------- LEVEL ----------
  let run = null; // { n, step, marks, answers, reflection }

  function level(n) {
    if (n < 1 || n > 100) return (location.hash = '#/map');
    if (!State.isUnlocked(n)) return (location.hash = '#/map');
    if (!run || run.n !== n) run = { n, step: 0, marks: [], answers: [], shown: [false, false, false], memo: {}, reflection: '', expr: 'neutral' };
    drawLevel();
  }

  const header = lv => `<div class="lvl-head"><span class="chip">Chapter ${lv.chapter}</span><span class="chip">Day ${lv.n}</span>${lv.boss ? '<span class="chip boss">👑 BOSS</span>' : ''}<span class="chip ghost">${esc(stageName(lv.n))}</span></div><h1>${esc(lv.title)}</h1>`;

  function progress(step) {
    const labels = ['Story', 'Learn', 'Challenge 1', 'Challenge 2', 'Challenge 3', 'Reflect', 'Result'];
    return `<ol class="steps">${labels.map((l, i) => `<li class="${i === step ? 'on' : i < step ? 'past' : ''}">${l}</li>`).join('')}</ol>`;
  }

  function drawLevel() {
    const lv = levels[run.n - 1], s = run.step;
    let body = '';
    if (s === 0) {
      run.expr = 'neutral';
      body = `<div class="panel"><h3>📖 Story</h3><p>${esc(lv.story)}</p></div>
              <div class="row"><button class="btn primary" data-act="next">Learn the concept →</button></div>`;
    } else if (s === 1) {
      run.expr = 'thinking';
      body = `<div class="panel"><h3>💡 Learn</h3><p>${esc(lv.learn)}</p></div>
              <p class="muted">Tip: you will use this in three short challenges. Answer in your own words first.</p>
              <div class="row"><button class="btn" data-act="back">← Back</button><button class="btn primary" data-act="next">Start challenges →</button></div>`;
    } else if (s >= 2 && s <= 4) {
      const i = s - 2, ch = lv.challenges[i], shown = run.shown[i], mark = run.marks[i];
      body = `<div class="panel"><h3>🎯 Challenge ${i + 1} of 3</h3><p class="q">${esc(ch.q)}</p>
        <textarea id="ans" rows="4" placeholder="Write your decision and why (decision, evidence, assumptions)..." ${shown ? 'readonly' : ''}>${esc(run.answers[i] || '')}</textarea>
        ${!shown ? `<div class="row"><button class="btn primary" data-act="reveal">Check with suggested decision</button></div>` : `
          <div class="answer"><b>Suggested decision and why</b><p>${esc(ch.a)}</p></div>
          <p>How did your answer compare?</p>
          <div class="row rate">
            <button class="btn ${mark === 'got' ? 'sel' : ''}" data-mark="got">✅ Got it (+${State.XP.got})</button>
            <button class="btn ${mark === 'partly' ? 'sel' : ''}" data-mark="partly">🟡 Partly (+${State.XP.partly})</button>
            <button class="btn ${mark === 'missed' ? 'sel' : ''}" data-mark="missed">❌ Missed (+0)</button>
          </div>
          ${mark ? `<div class="row"><button class="btn primary" data-act="next">${i < 2 ? 'Next challenge →' : 'Reflect →'}</button></div>` : ''}`}
        <div class="row"><button class="btn small" data-act="back">← Back</button></div>
      </div>`;
    } else if (s === 5) {
      run.expr = 'empathetic';
      body = lv.n === 100 ? memoForm() : `<div class="panel"><h3>🪞 Reflect (+${State.XP.reflection} XP)</h3>
        <p><b>Analyst habit:</b> state the decision, cite evidence, name assumptions, identify trade-offs and say what you would measure next.</p>
        <textarea id="refl" rows="4" placeholder="In 1–2 sentences: what would you measure next, and what assumption could be wrong?">${esc(run.reflection)}</textarea>
        <div class="row"><button class="btn" data-act="back">← Back</button><button class="btn" data-act="skip">Skip reflection</button><button class="btn primary" data-act="finish">Finish level</button></div></div>`;
    } else {
      const res = run.result, win = res.mastered;
      run.expr = win ? 'confident' : 'empathetic';
      const nextOpen = lv.n < 100;
      body = `<div class="panel result"><h3>${win ? '🎉 Level mastered!' : '📚 Level complete'}</h3>
        <p class="big">+${res.xp} XP <small>(best saved)</small></p>
        <p>You solved <b>${res.solved}/3</b> challenges. ${win ? 'Great work. This concept will return in later levels.' : 'Review the concept and replay to reach mastery (2 of 3). Wrong answers are how we learn.'}</p>
        <ul class="plain">${lv.challenges.map((c, i) => `<li>${{ got: '✅', partly: '🟡', missed: '❌' }[run.marks[i]]} ${esc(c.q)}</li>`).join('')}</ul>
        ${lv.n === 100 ? `<p class="big">🏆 You completed all 100 days. Total: ${State.totalXP()} XP.</p>` : ''}
        <div class="row"><button class="btn" data-act="replay">↻ Replay</button><a class="btn" href="#/map">Map</a>${nextOpen ? `<a class="btn primary" href="#/level/${lv.n + 1}">Next level →</a>` : ''}</div></div>`;
    }
    const exprNow = (s >= 2 && s <= 4) ? ({ got: 'confident', partly: 'thinking', missed: 'empathetic' }[run.marks[s - 2]] || 'concerned') : run.expr;
    app.innerHTML = `<section class="card">${header(lv)}<div class="art">${Art.scene(lv, exprNow)}</div>${progress(s)}${body}</section>`;
    bind(lv);
  }

  function memoForm() {
    const f = [['causes', 'Three root causes'], ['metrics', 'Supporting metrics'], ['options', 'Options and trade-offs'], ['plan', 'Recommended plan'],
      ['impact', 'Expected financial impact'], ['risks', 'Risks and owners'], ['timeline', '30 / 60 / 90-day timeline'], ['kpis', 'KPIs and what evidence could change my mind']];
    return `<div class="panel"><h3>📝 Final boss: Turnaround Board Memo (+${State.XP.reflection} XP)</h3>
      <p>Write a short memo for the board. Fill at least 4 sections to earn the XP.</p>
      ${f.map(([k, l]) => `<label class="field">${l}<textarea data-memo="${k}" rows="2">${esc(run.memo[k] || '')}</textarea></label>`).join('')}
      <div class="row"><button class="btn" data-act="back">← Back</button><button class="btn" data-act="download">⬇ Download memo (.txt)</button><button class="btn primary" data-act="finish">Finish final level</button></div></div>`;
  }

  function bind(lv) {
    const s = run.step;
    const ans = document.getElementById('ans');
    if (ans) ans.addEventListener('input', () => { run.answers[s - 2] = ans.value; });
    document.querySelectorAll('[data-memo]').forEach(t => t.addEventListener('input', () => { run.memo[t.dataset.memo] = t.value; }));
    const refl = document.getElementById('refl');
    if (refl) refl.addEventListener('input', () => { run.reflection = refl.value; });

    document.querySelectorAll('[data-mark]').forEach(b => b.onclick = () => { run.marks[s - 2] = b.dataset.mark; drawLevel(); });
    document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'next') { run.step++; drawLevel(); window.scrollTo(0, 0); }
      else if (a === 'back') { run.step = Math.max(0, run.step - 1); drawLevel(); }
      else if (a === 'reveal') {
        if ((ans.value || '').trim().length < 3) { ans.focus(); ans.placeholder = 'Please write a short answer first. Trying first is how you learn.'; return; }
        run.answers[s - 2] = ans.value; run.shown[s - 2] = true; drawLevel();
      }
      else if (a === 'skip') { run.reflection = ''; finish(lv, false); }
      else if (a === 'finish') {
        const ok = lv.n === 100 ? Object.values(run.memo).filter(v => v.trim().length >= 10).length >= 4 : run.reflection.trim().length >= 10;
        finish(lv, ok);
      }
      else if (a === 'replay') { run = null; level(lv.n); }
      else if (a === 'download') downloadMemo();
    });
  }

  function finish(lv, reflected) {
    const marks = [0, 1, 2].map(i => run.marks[i] || 'missed');
    run.result = State.finish(lv.n, marks, reflected);
    run.step = 6; renderHUD(); drawLevel(); window.scrollTo(0, 0);
  }

  function downloadMemo() {
    const names = { causes: 'Three root causes', metrics: 'Supporting metrics', options: 'Options and trade-offs', plan: 'Recommended plan', impact: 'Expected financial impact', risks: 'Risks and owners', timeline: '30/60/90-day timeline', kpis: 'KPIs and what would change my mind' };
    const text = 'TURNAROUND BOARD MEMO\n\n' + Object.keys(names).map(k => `${names[k]}\n${run.memo[k] || '(not written)'}\n`).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = 'turnaround-board-memo.txt'; a.click(); URL.revokeObjectURL(a.href);
  }

  // ---------- ROUTER ----------
  function route() {
    renderHUD();
    const h = location.hash || '#/';
    const m = h.match(/^#\/level\/(\d+)/);
    if (m) level(parseInt(m[1], 10));
    else if (h === '#/map') map();
    else if (h === '#/about') about();
    else home();
    if (!m) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  document.getElementById('reset').onclick = () => {
    if (confirm('Erase all saved progress on this device?')) { State.reset(); run = null; location.hash = '#/'; route(); }
  };
  route();
})();
