# Architecture

Static single-page app. Files load in this order: `data.js` → `art.js` → `state.js` → `app.js`. Each file exposes one global (`GAME_DATA`, `Art`, `State`).

## Data model (`js/data.js`)
`GAME_DATA = { chapters: [10 names], levels: [100 items] }`
Level: `{ n, title, chapter, boss, story, learn, challenges:[{q,a} x3], bg (1-10), scene (label) }`

## Progress model (`State`, saved in localStorage key `business-life-sim-v1`)
`{ player, levels: { [n]: { xp, solved, mastered, marks:['got'|'partly'|'missed' x3] } } }`
- XP per level = 30 / 15 / 0 for each challenge + 10 for reflection (max 100). Best score is kept.
- Mastery = at least 2 of 3 challenges marked "got it".
- Level N unlocks when level N-1 has been completed.

## Routing (`app.js`, hash based)
`#/` home · `#/map` level map · `#/level/N` level · `#/about` how to play. Hash routing works on GitHub Pages without server settings.

## Level state machine
step 0 Story → 1 Learn → 2,3,4 Challenges → 5 Reflect (Level 100: Board Memo form) → 6 Result.

## Self-assessment grading
Challenge answers are open-ended, so the player writes an answer, reveals the suggested decision and rates themselves. No server and no AI grading needed. Future upgrade: add keyword checks per challenge or an AI grader behind an API.

## Ideas for next versions
Multiple-choice mode, spaced revision of old concepts, badges per chapter, sound, language packs, cloud save.
