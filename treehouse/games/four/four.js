// Four in a Row: the screens. The rules live in engine.js, the puzzles in puzzles.js.
// Keep this a function, not a bare { } block: older iPads lose the names inside a block.
(function () {
'use strict';
const F = Four, S = () => Den.store('four'), $ = Den.$;
const eye = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#fff"/><circle cx="${x + 1}" cy="${y + 1}" r="${r}" fill="#1a2233"/><circle cx="${x + 3}" cy="${y - 2}" r="2.300" fill="#fff"/>`;
const pic = {
  pip: '<path d="M8 84q-2-12 12-12h50q8-2 8-22 0-12 8-12t10 14q0 34-24 34H14z" fill="#f2c08a"/><path d="M80 42l-4-18M92 42l6-16" stroke="#d99b5e" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="50" r="31" fill="#e0567a"/><path d="M42 50m0-6a6 6 0 1 1-8 8 14 14 0 1 1 22 4 22 22 0 1 1-6-30" fill="none" stroke="#a82f52" stroke-width="5" stroke-linecap="round"/>' + eye(76, 22, 5) + eye(96, 24, 5).replace(/96|97|99/g, m => m - 4) + '<path d="M80 62q6 5 11 0" stroke="#8a4a1e" stroke-width="3" fill="none" stroke-linecap="round"/>',
  bolt: '<path d="M50 20V8" stroke="#5b7285" stroke-width="5"/><circle cx="50" cy="8" r="6" fill="#ff5a4d"/><rect x="4" y="42" width="12" height="24" rx="5" fill="#5b7285"/><rect x="84" y="42" width="12" height="24" rx="5" fill="#5b7285"/><rect x="13" y="19" width="74" height="70" rx="17" fill="#8fc7dd"/><path d="M70 19q17 0 17 17v36q0 17-17 17H56q16-30 14-70z" fill="#69a8c2"/><rect x="22" y="30" width="56" height="30" rx="13" fill="#17324a"/><circle cx="38" cy="45" r="7" fill="#ffe08a"/><circle cx="62" cy="45" r="7" fill="#ffe08a"/><path d="M34 73h32M42 69v8M50 69v8M58 69v8" stroke="#17324a" stroke-width="3"/>',
  olive: '<path d="M18 30L16 6l22 12h24L84 6l-2 24q10 14 8 34-4 30-40 30T10 64Q8 44 18 30z" fill="#a9744f"/><path d="M50 58q24 0 26 18-8 16-26 16T24 76q2-18 26-18z" fill="#e9cfa9"/><circle cx="33" cy="40" r="18" fill="#f3dfc0"/><circle cx="67" cy="40" r="18" fill="#f3dfc0"/>' + eye(33, 40, 8) + eye(67, 40, 8) + '<path d="M43 50h14l-7 12z" fill="#f59a23"/><path d="M34 74l5 4 5-4M56 74l5 4 5-4M45 82l5 4 5-4" stroke="#a9744f" stroke-width="3" fill="none"/>',
  ember: '<path d="M24 26L14 4l22 12zM76 26L86 4 64 16z" fill="#ffd34d"/><path d="M50 12q36 0 36 36 0 18-14 26-2 20-22 20T28 74Q14 66 14 48q0-36 36-36z" fill="#d8453b"/><path d="M50 58q22 0 22 17-3 19-22 19T28 75q0-17 22-17z" fill="#f58b6c"/><path d="M42 12l8-10 8 10-8 10z" fill="#ffd34d"/>' + eye(34, 42) + eye(66, 42) + '<circle cx="42" cy="70" r="3" fill="#7d1f1a"/><circle cx="58" cy="70" r="3" fill="#7d1f1a"/><path d="M38 80q12 9 24 0" stroke="#7d1f1a" stroke-width="3" fill="none" stroke-linecap="round"/>',
  friend: '<use href="#sun" x="0" y="8" width="60" height="60"/><use href="#moon" x="40" y="34" width="60" height="60"/>',
  sun: '<use href="#sun" width="100" height="100"/>', moon: '<use href="#moon" width="100" height="100"/>'
};
const face = n => `<svg viewBox="0 0 100 100" aria-hidden="true">${pic[n]}</svg>`;
const FOES = { pip: ['Pip', 'Hardly looks'], bolt: ['Bolt', 'Sees one move'], olive: ['Olive', 'Thinks 3 turns ahead'], ember: ['Ember', 'Thinks 6 turns ahead'], friend: ['A friend', 'Two people, one screen'] };
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---------- the board on screen ---------- */
const X = c => c * 100 + 50, Y = r => 650 - r * 100;
let holes = ''; for (let i = 0; i < 42; i++) holes += `M${X(i % 7) - 40} ${Y(Math.floor(i / 7)) }a40 40 0 1 0 80 0a40 40 0 1 0-80 0z`;
const disc = (p, x, y, more = '') => `<use href="#${p === 1 ? 'sun' : 'moon'}" x="${x - 45}" y="${y - 45}" width="90" height="90" ${more}/>`;
function Board(el, onCol) {
  el.innerHTML = `<div class="board"><svg viewBox="0 0 700 710" aria-hidden="true"></svg><div class="cols">${[0, 1, 2, 3, 4, 5, 6].map(c => `<button data-c="${c}"></button>`).join('')}</div></div>`;
  const box = el.firstChild, svg = $('svg', box), btns = [...box.querySelectorAll('.cols button')];
  btns.forEach((b, c) => b.onclick = () => onCol && onCol(c));
  // o: b board, last column just played, aim column, p whose aim, glow columns, bad column, think
  return o => {
    const b = o.b, w = F.winLine(b), top = c => { for (let r = 5; r >= 0; r--) if (b[F.at(c, r)]) return r; return -1; };
    let s = `<rect y="100" width="700" height="605" rx="34" style="fill:var(--hole)"/>`;
    for (let i = 0; i < 42; i++) if (b[i]) {
      const c = i % 7, r = Math.floor(i / 7), fresh = o.last === c && top(c) === r;
      s += disc(b[i], X(c), Y(r), fresh ? `class="fall" style="--dy:${50 - Y(r)}px"` : '');
    }
    if (o.aim != null) { const r = F.row(b, o.aim); s += disc(o.p, X(o.aim), 50) + disc(o.p, X(o.aim), Y(r), 'opacity=".45"'); }
    s += `<path fill-rule="evenodd" style="fill:var(--board)" d="M34 100H666a34 34 0 0 1 34 34V671a34 34 0 0 1-34 34H34a34 34 0 0 1-34-34V134a34 34 0 0 1 34-34z${holes}"/>`;
    for (const c of o.glow || []) { const r = F.row(b, c); if (r >= 0) s += `<circle class="glow" cx="${X(c)}" cy="${Y(r)}" r="38" fill="none" stroke="#ffd34d" stroke-width="11"/>`; }
    for (const c of o.bad || []) { const r = F.row(b, c); if (r >= 0) s += `<path class="glow" d="M${X(c) - 22} ${Y(r) - 22}l44 44m0-44l-44 44" stroke="#e0322b" stroke-width="13" stroke-linecap="round"/>`; }
    if (w) { const p = i => [X(i % 7), Y(Math.floor(i / 7))], [a, z] = [p(w[0]), p(w[3])]; s += `<path d="M${a}L${z}" stroke="#fff" stroke-width="14" stroke-linecap="round"/>` + w.map(i => `<circle cx="${p(i)[0]}" cy="${p(i)[1]}" r="42" fill="none" stroke="#fff" stroke-width="9"/>`).join(''); }
    svg.innerHTML = s; box.classList.toggle('think', !!o.think);
    btns.forEach((e, c) => {
      const n = b.filter((v, i) => i % 7 === c && v).length;
      e.disabled = !!o.off || n === 6;
      e.setAttribute('aria-label', `Column ${c + 1}, ${n} discs${o.aim === c ? ', aimed. Press again to drop' : ''}`);
    });
  };
}
// The usual layout: a board, a speaking character, buttons
function stage(el, who) {
  el.innerHTML = `<div class="four play"><div id="bd" style="width:100%"></div><div class="side"><div class="say"><span id="who">${face(who)}</span><p id="msg" aria-live="polite"></p></div><div id="under" class="side"></div></div></div>`;
  return { say(t, f) { if ($('#msg').textContent === t) return; $('#msg').textContent = t; if (f) $('#who').innerHTML = face(f); Den.speak(t); }, under: $('#under') };
}
const btn = (id, t, main, off) => `<button id="${id}" class="${main ? 'main' : ''}" ${off ? 'disabled' : ''}>${t}</button>`;
const on = map => { for (const k in map) { const e = document.getElementById(k); if (e) e.onclick = map[k]; } };

/* ---------- menu ---------- */
function menu(el) {
  const s = S(), solved = s.solved || {}, total = FourPuzzles.reduce((n, p) => n + p.list.length, 0), jobs = s.jobs || {};
  const live = s.game && s.game.moves.length && !F.winLine(F.replay(s.game.moves, s.game.first));
  const draw = () => {
    el.innerHTML = `<div class="four menu"><section><h2>Who will you play?</h2><p>Make four suns in a row: across, up or slanting.</p>
    ${live ? `<button class="main" data-go="four-play">Go on with your game against ${FOES[s.game.foe][0]}</button>` : ''}
    <div class="foes">${Object.keys(FOES).map(f => `<button data-foe="${f}">${face(f)}<b>${FOES[f][0]}</b><small>${FOES[f][1]}</small>${s.wins && s.wins[f] ? `<small>You won ${s.wins[f]}</small>` : ''}</button>`).join('')}</div>
    <div class="row seg"><span>First move:</span><button id="f1" aria-pressed="${s.first !== 2}">Sun (you)</button><button id="f2" aria-pressed="${s.first === 2}">Moon</button></div></section>
    <div class="jobs"><button data-go="four-puzzles"><b>Puzzles</b><small>Learn the five big ideas. ${Object.keys(solved).length} of ${total} solved.</small></button>
    <button data-go="four-robot"><b>Teach a robot</b><small>Write a program that plays for you. ${Object.keys(jobs).length} of ${JOBS.length} jobs done.</small></button></div></div>`;
    el.querySelectorAll('[data-foe]').forEach(b => b.onclick = () => { s.game = { foe: b.dataset.foe, first: s.first || 1, moves: [] }; Den.save(); Den.go('four-play'); });
    on({ f1() { s.first = 1; Den.save(); draw(); }, f2() { s.first = 2; Den.save(); draw(); } });
  };
  draw();
}

/* ---------- playing ---------- */
const THINK = ['Look at the spot on top. What could Moon do there?', 'Pause. Can Moon win next turn?', 'Is there a better column? Tap it to compare.', 'What will Moon do after this?'];
function play(el) {
  const s = S(), g = s.game || (s.game = { foe: 'pip', first: 1, moves: [] });
  const two = g.foe === 'friend', name = two ? 'Moon' : FOES[g.foe][0], ui = stage(el, two ? 'sun' : g.foe);
  let aim = null, hint = 0, glow = [], bad = [], hyp = null, last = null, busy = false, asked = 0;
  const line = () => hyp ? g.moves.concat(hyp) : g.moves;
  const board = () => F.replay(line(), g.first);
  const turn = () => line().length % 2 ? F.other(g.first) : g.first;
  const over = b => F.winLine(b) || F.full(b);
  const draw = Board($('#bd'), tap);

  function show() {
    const b = board(), end = over(b);
    draw({ b, last, aim, p: turn(), glow, bad, think: hyp, off: busy || end });
    last = null;
    if (hyp) ui.under.innerHTML = `<div class="btns">${btn('real', 'Back to the real game', 1)}${btn('stepb', 'Step back', 0, !hyp.length)}</div>`;
    else if (end) {
      const w = F.winLine(b), lostTo = w && b[w[0]] === 2 && !two, tp = lostTo && F.turningPoint(g.moves, 1, g.first);
      ui.under.innerHTML = `<div class="btns">${tp ? btn('moment', 'Go back to this moment', 1) : ''}${btn('again', 'Play again', !tp)}${btn('undo', 'Take back')}</div>`;
      on({ moment() { g.moves = g.moves.slice(0, tp.at); Den.save(); reset(); if (tp.why === 'win' || tp.why === 'block') { ui.say(tp.why === 'win' ? 'Here it is. You had a win in this spot. Can you see it?' : `Here it is. ${name} was about to make four. Where is the gap?`); } else { ui.say(tp.why === 'gift' ? 'Here it is. The old move let Moon win on top. Try another column.' : 'Here it is. After the old move, Moon could make two threats. Try something else.'); } } });
    } else ui.under.innerHTML = `<div class="btns">${btn('what', 'What if?', 0, busy)}${btn('hint', hint ? 'Show me' : 'Hint', 0, busy)}${btn('undo', 'Take back', 0, busy || g.moves.length < (two || g.first === 1 ? 1 : 2))}${btn('again', 'Start over', 0, busy || !g.moves.length)}</div>`;
    on({ what() { hyp = []; aim = null; glow = []; bad = []; hint = 0; ui.say('This is only pretend. Drop for Sun, then for Moon. What happens?'); show(); },
      real() { hyp = null; ui.say('Back to the real game. What did you find out?'); show(); },
      stepb() { hyp.pop(); ui.say(`${turn() === 1 ? 'Sun' : 'Moon'} to try a move.`); show(); },
      hint: help, undo, again() { g.moves = []; Den.save(); reset(); begin(); } });
  }
  function reset() { aim = null; hint = 0; glow = []; bad = []; hyp = null; busy = false; show(); }
  function undo() {
    g.moves.pop();
    if (!two) while (g.moves.length && turn() !== 1) g.moves.pop();
    Den.save(); reset(); if (!two && turn() !== 1) return foe();
    ui.say('Taken back. Look again.');
  }
  function tap(c) {
    if (busy) return;
    if (hyp) {
      if (over(board())) return;
      hyp.push(c); last = c; const b = board(), w = F.winLine(b);
      ui.say(w ? `${b[w[0]] === 1 ? 'Sun' : 'Moon'} would win this way. Step back and try another, or go back to the real game.` : F.full(b) ? 'The board would be full.' : `Now drop for ${turn() === 1 ? 'Sun. Pick your next move' : 'Moon. Pick the move that is worst for you'}.`);
      return show();
    }
    if (aim !== c) { aim = c; if (asked++ % 3 === 0) ui.say(asked === 1 ? 'You are aiming. Tap the same column again to drop.' : two ? 'Tap again to drop.' : THINK[Math.floor(asked / 3) % THINK.length]); return show(); }
    move(c);
  }
  function move(c) {
    const p = turn(), before = board(), double = F.wins(before, p).length > 1;
    aim = null; hint = 0; glow = []; bad = []; g.moves.push(c); last = c; Den.save();
    const b = board();
    if (over(b)) { finish(b, double); return show(); }
    if (two) { ui.say(turn() === 1 ? 'Sun, your turn.' : 'Moon, your turn.', turn() === 1 ? 'sun' : 'moon'); return show(); }
    if (turn() === 2) return foe();
    ui.say(`${name} picked column ${c + 1}. What does ${name} want there?`); show();
  }
  function foe() {
    busy = true; show(); ui.say(`${name} is thinking.`);
    Den.later(() => { busy = false; move(F.PLAYERS[g.foe](board(), 2)); }, 900);
  }
  function finish(b, double) {
    const w = F.winLine(b), p = w && b[w[0]];
    if (!w) return ui.say('The board is full. It’s a draw, and that is hard to do!');
    if (two) return ui.say(`${p === 1 ? 'Sun' : 'Moon'} made four! Swap sides and play again?`, p === 1 ? 'sun' : 'moon');
    if (p === 1) { s.wins = s.wins || {}; s.wins[g.foe] = (s.wins[g.foe] || 0) + 1; Den.save(); return ui.say(double ? `You made two threats at once, and ${name} could only block one. That is a real strategy!` : `Four in a row! ${name} didn’t see that coming.`); }
    const t = F.turningPoint(g.moves, 1, g.first);
    ui.say(t ? `${name} made four this time. There was one moment that changed the game. Want to go back and try it differently?` : `${name} made four this time. Want another go?`);
  }
  function help() {
    const b = board(), p = turn(), q = F.other(p), you = p === 1 ? 'suns' : 'moons', them = two ? (q === 1 ? 'Sun' : 'Moon') : name;
    const w = F.wins(b, p), t = F.wins(b, q), k = F.forks(b, p), sf = F.safe(b, p), un = F.free(b).filter(c => !sf.includes(c));
    const first = !hint; hint = first ? 1 : 0; aim = null; glow = []; bad = [];
    if (w.length) { if (!first) glow = w; ui.say(first ? `Look at your own ${you} first. Three of them have a gap.` : 'Right here makes four!'); }
    else if (t.length) { if (!first) glow = t; ui.say(first ? `Careful. ${them} has three with a gap. Can you find it?` : `${them} wants this spot. Take it first!`); }
    else if (k.length) { if (!first) glow = k; ui.say(first ? `One move makes two threats at once. ${them} can only block one.` : 'Drop here, then look for your two threats.'); }
    else if (un.length && sf.length) { if (!first) bad = un; ui.say(first ? `Some columns give ${them} a win on top. Which ones?` : `Not here. ${them} would win on top.`); }
    else { if (!first) glow = [F.best(b, p, 4)]; ui.say(first ? 'No danger now. Spots near the middle can join more fours than spots at the edge.' : 'This is a strong spot.'); }
    show();
  }
  function begin() {
    show();
    if (over(board())) return finishShown();
    if (!two && turn() === 2) return foe();
    ui.say(g.moves.length ? 'Your game is still here. Your turn.' : two ? 'Sun goes ' + (turn() === 1 ? 'first.' : 'second. Moon starts.') : 'You are the suns. Tap a column to aim, then tap it again to drop.');
  }
  function finishShown() { ui.say('This game is finished. Play again?'); }
  begin();
}

/* ---------- puzzles ---------- */
const key = (set, m) => set.id + ':' + m;
function puzzles(el) {
  const done = S().solved || {};
  el.innerHTML = `<div class="four menu">${FourPuzzles.map(set => `<section class="set"><h2>${set.name}</h2><p>${set.ask}</p><div class="dots">${set.list.map((m, i) => `<button data-go="four-${set.id}-${i + 1}" class="${done[key(set, m)] ? 'done' : ''}" aria-label="${set.name} ${i + 1}${done[key(set, m)] ? ', solved' : ''}">${i + 1}</button>`).join('')}</div></section>`).join('')}</div>`;
}
function puzzle(el, set, n) {
  const start = F.replay([...set.list[n]].map(Number)), ui = stage(el, 'sun');
  let b, left, aim, last, off, tries = 0, glow = [], state, hyp = false;
  const draw = Board($('#bd'), tap);
  const si = FourPuzzles.indexOf(set), next = set.list[n + 1] ? `four-${set.id}-${n + 2}` : FourPuzzles[si + 1] ? `four-${FourPuzzles[si + 1].id}-1` : 'four-puzzles';
  $('#back').dataset.to = 'four-puzzles';
  function begin(msg) { b = start; left = set.moves; aim = last = null; off = false; glow = []; state = 'go'; hyp = false; show(); ui.say(msg || set.ask, 'sun'); }
  function show() {
    draw({ b, last, aim, p: 1, glow, off }); last = null;
    ui.under.innerHTML = `<div class="btns">${state === 'done' ? btn('nx', set.list[n + 1] ? 'Next puzzle' : FourPuzzles[si + 1] ? `Next idea: ${FourPuzzles[si + 1].name}` : 'All puzzles', 1) : state === 'bad' ? btn('re', 'Try again', 1) : ''}${state !== 'done' && tries > 1 ? btn('sh', 'Show me where') : ''}${state === 'go' && b !== start ? btn('re', 'Start again') : ''}</div>
      <div class="dots">${set.list.map((m, i) => `<button data-go="four-${set.id}-${i + 1}" ${i === n ? 'aria-current="true"' : ''} class="${(S().solved || {})[key(set, m)] ? 'done' : ''}" aria-label="Puzzle ${i + 1}">${i + 1}</button>`).join('')}</div>`;
    on({ nx: () => Den.go(next), re: () => begin(), sh() { begin('Look at this spot. Why is it the one?'); glow = answers(b); show(); } });
  }
  const answers = b => set.id === 'gift' ? F.free(b).filter(c => !F.safe(b, 1).includes(c)) : set.id === 'block' ? F.wins(b, 2) : left === 1 ? F.wins(b, 1) : F.free(b).filter(c => F.keepsForce(F.drop(b, c, 1), 1, left - 1));
  function put(c, p) { b = F.drop(b, c, p); last = c; show(); }
  function solved(t) { state = 'done'; off = true; const s = S(); (s.solved = s.solved || {})[key(set, set.list[n])] = 1; Den.save(); show(); ui.say(t); }
  function wrong(t) { state = 'bad'; off = true; tries++; show(); ui.say(t); }
  function tap(c) {
    if (off) return;
    if (aim !== c) { aim = c; return show(); }
    aim = null; glow = [];
    const ok = answers(b).includes(c), moonWins = F.wins(F.drop(b, c, 1), 2);
    off = true; put(c, 1);
    if (set.id === 'gift') {
      if (!ok) return Den.later(() => wrong('That one is safe. Moon can’t win after it. Keep hunting for the trap.'), 700);
      return Den.later(() => { put(moonWins[0], 2); solved('Yes, that’s the trap! Moon lands on top and wins. Now you know to stay away.'); }, 900);
    }
    if (set.id === 'block' && ok) return Den.later(() => solved('Blocked! Moon has no way to win now.'), 600);
    if (F.winLine(b)) return solved(set.moves === 1 ? 'Four in a row! You spotted it.' : 'You planned that from the start. Four in a row!');
    if (!ok) return Den.later(() => {
      if (moonWins.length) { put(moonWins[0], 2); return wrong('Look what Moon did. Check Moon’s threats, then try again.'); }
      wrong(set.moves === 1 ? 'Not four yet. Look slanting too.' : F.wins(b, 1).length ? 'Good threat, but Moon can block it. Look for a stronger move.' : 'Moon has time to answer that one. Try another column.');
    }, 800);
    left--;
    Den.later(() => {
      const t = F.wins(b, 1), all = F.free(b);
      const hold = all.filter(c => !F.canForce(F.drop(b, c, 2), 1, left - 1)), reply = t.length ? t[0] : hold.concat(all)[0];
      off = false; put(reply, 2);
      ui.say(t.length > 1 ? 'Two threats! Moon blocked one. Now finish it.' : left === 1 ? 'Moon answered. Now finish it.' : 'Moon had to answer. What next?');
    }, 1000);
  }
  begin();
}

/* ---------- teach a robot ---------- */
const CARDS = {
  win:    ['If I can make four, do it', '#ffd34d', ['winning_moves(board, SUN)']],
  block:  ['If Moon can make four, block it', '#ff9f80', ['winning_moves(board, MOON)']],
  fork:   ['If I can make two threats, do it', '#f7a8d0', ['double_threats(board, SUN)']],
  middle: ['If the middle has room, drop there', '#8fd8f0', null],
  safe:   ['If a column is safe on top, pick one', '#9fe0a8', ['safe_moves(board, SUN)']],
  any:    ['Drop in any open column', '#d9dde6', null]
};
const JOBS = [
  { id: 'unstick', name: 'Unstick the robot', foe: 'pip', start: ['middle'], cards: ['middle', 'any'], goal: 0, text: 'This robot only knows one rule. Press Run and see where it gets stuck. Then add a card to fix it.' },
  { id: 'pip', name: 'Beat Pip', foe: 'pip', start: ['any'], cards: ['win', 'block', 'middle', 'any'], goal: 14, text: 'This robot drops anywhere. Teach it to win at least 14 of 20 games.' },
  { id: 'order', name: 'Fix the bug', foe: 'bolt', start: ['any', 'win', 'block'], cards: ['win', 'block', 'any'], goal: 4, text: 'All the right cards are here, but the robot plays badly. It reads from the top and does the first card that fits. What is wrong? Win 4 of 20.' },
  { id: 'bolt', name: 'Beat Bolt', foe: 'bolt', start: ['win', 'block', 'any'], cards: ['win', 'block', 'middle', 'safe', 'any'], goal: 11, text: 'Bolt wins and blocks too. Give your robot better ideas and win 11 of 20.' },
  { id: 'olive', name: 'Surprise Olive', foe: 'olive', start: [], cards: Object.keys(CARDS), goal: 1, text: 'Olive thinks ahead, but your robot only follows rules. Can it catch her even once in 20 games?' }
];
function python(prog) {
  let out = 'from random import choice\n\ndef choose_column(board):\n';
  if (!prog.length) return out + '    pass  # no rules yet';
  prog.forEach(id => {
    out += `    # ${CARDS[id][0]}\n`;
    if (id === 'middle') out += '    if 3 in open_columns(board):\n        return 3\n';
    else if (id === 'any') out += '    return choice(open_columns(board))\n';
    else out += `    moves = ${CARDS[id][2][0]}\n    if moves:\n        return choice(moves)\n`;
  });
  return out + '\n# Python counts from 0, so 3 is the fourth column.';
}
function robot(el) {
  const s = S(); s.jobs = s.jobs || {}; s.progs = s.progs || {};
  let job = JOBS.find(j => j.id === s.job) || JOBS.find(j => !s.jobs[j.id]) || JOBS[0];
  let prog, b, turn, at, state, timer, last, results = [], running, code = false, busy = false, first = 1;
  el.innerHTML = `<div class="four play"><div class="side robot"><div class="dots" id="jobs"></div><div class="panel"><h2 id="jn"></h2><p id="jt"></p></div><div id="bd"></div><div class="btns">${btn('run', 'Run', 1)}${btn('step', 'One step')}${btn('new', 'Clear board')}</div><div class="say"><span id="who"></span><p id="msg" aria-live="polite"></p></div></div>
    <div class="side"><div class="panel"><h3>My program</h3><ol class="cards" id="prog"></ol><p id="addh">Add a card</p><div class="tray" id="tray"></div></div>
    <div class="panel"><button id="many" class="main">Play 20 quick games</button><div class="tally" id="tally" hidden></div><p id="res"></p><button id="nextj" class="main" hidden>Next job</button></div>
    <div class="panel"><button id="py" style="background:var(--soft)"></button><pre id="code" hidden></pre></div></div></div>`;
  const draw = Board($('#bd'), null);
  const say = (t, f) => { $('#msg').textContent = t; $('#who').innerHTML = face(f || 'sun'); if (!running || state !== 'go') Den.speak(t); };
  const stop = () => { running = false; clearTimeout(timer); $('#run').textContent = 'Run'; };
  function load(j) { stop(); job = j; s.job = j.id; prog = (s.progs[j.id] || j.start).slice(); results = []; busy = false; Den.save(); clear(); all(); }
  function clear() { stop(); b = F.empty(); turn = first = 1; at = 0; state = 'go'; last = null; paint(); say('Press Run to watch, or One step to go slowly.'); }
  function changed() { s.progs[job.id] = prog; Den.save(); results = []; clear(); all(); }
  function paint(mark) {
    draw({ b, last, off: true }); last = null;
    $('#prog').innerHTML = prog.map((id, i) => `<li class="rule ${mark && i < mark.i ? 'no' : mark && i === mark.i ? mark.k : ''}" style="--c:${CARDS[id][1]}"><b>${CARDS[id][0]}</b><span><button data-up="${i}" ${i ? '' : 'disabled'} aria-label="Move up">▲</button><button data-rm="${i}" aria-label="Remove">✕</button></span></li>`).join('') || '<li class="empty">No cards yet. The robot doesn’t know what to do.</li>';
    $('#step').disabled = state !== 'go';
  }
  function all() {
    $('#jobs').innerHTML = JOBS.map((j, i) => `<button data-job="${i}" class="${s.jobs[j.id] ? 'done' : ''}" ${j === job ? 'aria-current="true"' : ''} aria-label="Job ${i + 1}: ${j.name}">${i + 1}</button>`).join('');
    $('#jn').textContent = job.name; $('#jt').textContent = job.text;
    const spare = job.cards.filter(c => !prog.includes(c));
    $('#addh').hidden = !spare.length;
    $('#tray').innerHTML = spare.map(c => `<button data-add="${c}" style="--c:${CARDS[c][1]}">${CARDS[c][0]}</button>`).join('');
    $('#many').hidden = !job.goal; $('#many').disabled = busy;
    $('#many').textContent = `Play 20 quick games with ${FOES[job.foe][0]}`;
    $('#tally').hidden = !results.length && !busy;
    $('#tally').innerHTML = Array.from({ length: 20 }, (_, i) => `<i class="${results[i] || ''}"></i>`).join('');
    const n = k => results.filter(r => r === k).length;
    $('#res').textContent = results.length ? `Won ${n('win')}, lost ${n('loss')}${n('draw') ? `, drew ${n('draw')}` : ''}${n('stuck') ? `, got stuck ${n('stuck')}` : ''}.${results.length === 20 ? n('win') >= job.goal ? ' Job done!' : ` You need ${job.goal}. Watch one game slowly and find out why it loses.` : ''}` : s.jobs[job.id] ? 'Job done!' : job.goal ? '' : 'Finish one whole game without getting stuck.';
    $('#nextj').hidden = !s.jobs[job.id] || job === JOBS[JOBS.length - 1];
    $('#py').textContent = code ? 'Hide Python' : 'Show as Python'; $('#code').hidden = !code; $('#code').innerHTML = esc(python(prog));
  }
  const pass = () => { s.jobs[job.id] = 1; Den.save(); };
  // One tick of the program: look at one card, or let the other player move
  function tick() {
    if (state !== 'go') return;
    if (turn === 2) {
      const c = F.PLAYERS[job.foe](b, 2); b = F.drop(b, c, 2); last = c; turn = 1; at = 0;
      paint(); say(`${FOES[job.foe][0]} picked column ${c + 1}.`, job.foe); return check();
    }
    if (at >= prog.length) { state = 'stuck'; stop(); paint({ i: prog.length }); return say(prog.length ? 'Stuck! No card fits, so the robot doesn’t know what to do. That is called a bug.' : 'The robot has no cards. Add one.'); }
    const m = F.runProgram([prog[at]], b, 1);
    if (!m) { paint({ i: at, k: 'look' }); say(`${CARDS[prog[at]][0]}? No. Next card.`); at++; return; }
    b = F.drop(b, m.col, 1); last = m.col; turn = 2; paint({ i: at, k: 'yes' }); say(`${CARDS[prog[at]][0]}. Yes! Column ${m.col + 1}.`); check();
  }
  function check() {
    const w = F.winLine(b); if (!w && !F.full(b)) return;
    state = 'over'; stop(); $('#step').disabled = true;
    const won = w && b[w[0]] === 1;
    if (!job.goal) { pass(); all(); }
    say(won ? 'Your robot won, and you wrote its program!' : w ? `${FOES[job.foe][0]} won. Which card was missing, or too low down?` : 'A draw. The board is full.', won ? 'sun' : w ? job.foe : 'sun');
  }
  function loop() { if (!running) return; tick(); if (running) timer = Den.later(loop, 750); }
  on({
    run() { if (running) return stop(); if (state !== 'go') clear(); running = true; $('#run').textContent = 'Pause'; loop(); },
    step() { stop(); tick(); }, new: clear,
    many() {
      stop(); if (busy) return; results = []; busy = true; const j = job, p = prog.slice(); all();
      const one = () => { if (job !== j || !busy || p.join() !== prog.join()) { busy = false; return all(); }
        results.push(F.match(p, j.foe, results.length % 2 === 0));
        if (results.length === 20) { busy = false; if (results.filter(r => r === 'win').length >= j.goal) pass(); }
        all(); if (busy) Den.later(one, 60); };
      Den.later(one, 60);
    },
    py() { code = !code; all(); }, nextj() { load(JOBS[JOBS.indexOf(job) + 1]); scrollTo(0, 0); }
  });
  $('.four', el).addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.up) { const i = +d.up; [prog[i - 1], prog[i]] = [prog[i], prog[i - 1]]; changed(); }
    else if (d.rm) { prog.splice(+d.rm, 1); changed(); }
    else if (d.add) { prog.push(d.add); changed(); }
    else if (d.job) load(JOBS[+d.job]);
  });
  load(job);
}

/* ---------- the room in the treehouse ---------- */
let art = '<rect width="280" height="170" rx="16" fill="#1f6fa8"/>';
[[0,0,1],[1,0,2],[2,0,1],[3,0,1],[4,0,2],[5,0,2],[1,1,1],[2,1,2],[3,1,2],[4,1,1],[2,2,1],[3,2,2],[4,2,2],[3,3,1],[4,3,1],[5,1,2]].forEach(([c, r, p]) => art += `<use href="#${p === 1 ? 'sun' : 'moon'}" x="${c * 45 + 7}" y="${128 - r * 40}" width="38" height="38"/>`);
Den.game({
  id: 'four', name: 'Four in a Row', blurb: 'Play, solve puzzles, or teach a robot',
  art: `<svg viewBox="0 0 280 170" aria-hidden="true">${art}</svg>`,
  open(el, sub) {
    const m = sub.match(/^(\w+)-(\d+)$/), set = m && FourPuzzles.find(p => p.id === m[1]);
    if (set && set.list[m[2] - 1]) puzzle(el, set, m[2] - 1);
    else if (sub === 'play') play(el); else if (sub === 'puzzles') puzzles(el); else if (sub === 'robot') robot(el); else menu(el);
  }
});
})();
