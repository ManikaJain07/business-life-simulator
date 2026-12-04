/* state.js - progress storage and XP rules.
   Progress is saved in this browser only (localStorage). No server needed. */
(function () {
  const KEY = 'business-life-sim-v1';
  // XP per level: 3 challenges x 30 + 10 for reflection = 100
  const XP = { got: 30, partly: 15, missed: 0, reflection: 10 };

  let data = { player: '', levels: {} };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) data = Object.assign(data, JSON.parse(raw));
  } catch (e) { /* storage blocked: game still works, just not saved */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };

  const State = {
    XP,
    get player() { return data.player; },
    setPlayer(name) { data.player = name; save(); },
    level(n) { return data.levels[n] || null; },
    // marks: array of 3 values 'got' | 'partly' | 'missed'; reflected: boolean
    finish(n, marks, reflected) {
      const xp = marks.reduce((s, m) => s + XP[m], 0) + (reflected ? XP.reflection : 0);
      const solved = marks.filter(m => m === 'got').length;
      const old = data.levels[n];
      if (!old || xp > old.xp) data.levels[n] = { xp, solved, mastered: solved >= 2, marks };
      else data.levels[n] = Object.assign({}, old, { mastered: old.mastered || solved >= 2 });
      save();
      return { xp, solved, mastered: solved >= 2 };
    },
    totalXP() { return Object.values(data.levels).reduce((s, l) => s + l.xp, 0); },
    completed() { return Object.keys(data.levels).length; },
    masteredCount() { return Object.values(data.levels).filter(l => l.mastered).length; },
    isUnlocked(n) { return n === 1 || !!data.levels[n - 1]; },
    nextLevel() { for (let i = 1; i <= 100; i++) if (!data.levels[i]) return i; return 100; },
    reset() { data = { player: '', levels: {} }; save(); }
  };
  window.State = State;
})();
