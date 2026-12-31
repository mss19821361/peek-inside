// Four in a Row: the rules and the thinking. No screen code in here.
// A board is a list of 42 numbers: 0 empty, 1 Sun, 2 Moon. Row 0 is the bottom row.
const Four = (() => {
  const W = 7, H = 6, at = (c, r) => r * W + c, other = p => 3 - p;
  const LINES = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++)
    for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const ec = c + 3 * dc, er = r + 3 * dr;
      if (ec < W && er < H && er >= 0) LINES.push([0, 1, 2, 3].map(i => at(c + i * dc, r + i * dr)));
    }
  const THROUGH = Array.from({ length: 42 }, (_, i) => LINES.filter(l => l.includes(i)));
  const ORDER = [3, 2, 4, 1, 5, 0, 6];

  const empty = () => Array(42).fill(0);
  const row = (b, c) => { for (let r = 0; r < H; r++) if (!b[at(c, r)]) return r; return -1; };
  const free = b => ORDER.filter(c => !b[at(c, H - 1)]);
  const drop = (b, c, p) => { const n = b.slice(); n[at(c, row(b, c))] = p; return n; };
  const makes4 = (b, i, p) => THROUGH[i].some(l => l.every(j => j === i || b[j] === p));
  const winLine = b => LINES.find(l => b[l[0]] && l.every(i => b[i] === b[l[0]])) || null;
  const full = b => free(b).length === 0;

  // Columns where p makes four right now
  const wins = (b, p) => free(b).filter(c => makes4(b, at(c, row(b, c)), p));
  // Columns that do not let the other side win on the very next turn
  const safe = (b, p) => free(b).filter(c => !wins(drop(b, c, p), other(p)).length);
  // Columns that make two winning threats at once
  const forks = (b, p) => safe(b, p).filter(c => wins(drop(b, c, p), p).length > 1);

  // Can p, to move, force a win within n of its own moves?
  function canForce(b, p, n) {
    if (wins(b, p).length) return true;
    if (n <= 1) return false;
    const must = wins(b, other(p));
    if (must.length > 1) return false;
    return (must.length ? must : free(b)).some(c => keepsForce(drop(b, c, p), p, n - 1));
  }
  // p has just moved. Does p still win within n more moves, whatever the other side does?
  function keepsForce(b, p, n) {
    const q = other(p), f = free(b);
    if (!f.length || wins(b, q).length) return false;
    const t = wins(b, p);
    if (t.length > 1) return n >= 1;
    return (t.length ? t : f).every(c => canForce(drop(b, c, q), p, n));
  }

  function score(b, p) {
    let s = 0;
    for (const l of LINES) {
      let a = 0, o = 0;
      for (const i of l) b[i] === p ? a++ : b[i] && o++;
      if (a && !o) s += [0, 1, 5, 20][a]; else if (o && !a) s -= [0, 1, 5, 20][o];
    }
    return s;
  }
  function search(b, p, d, lo, hi) {
    const f = free(b);
    if (!f.length) return 0;
    if (wins(b, p).length) return 10000 + d;
    if (!d) return score(b, p);
    for (const c of f) {
      const v = -search(drop(b, c, p), other(p), d - 1, -hi, -lo);
      if (v > lo) lo = v;
      if (lo >= hi) break;
    }
    return lo;
  }
  function best(b, p, depth) {
    const w = wins(b, p);
    if (w.length) return w[0];
    let top = -1e9, pick = [];
    for (const c of free(b)) {
      const v = -search(drop(b, c, p), other(p), depth - 1, -1e9, -top + 1);
      if (v > top) { top = v; pick = [c]; } else if (v === top) pick.push(c);
    }
    return any(pick);
  }
  const any = a => a[Math.floor(Math.random() * a.length)];

  // The four players you can meet
  const PLAYERS = {
    pip:   (b, p) => { const w = wins(b, p); return w.length && Math.random() < .5 ? w[0] : any(free(b)); },
    bolt:  (b, p) => { const w = wins(b, p), t = wins(b, other(p)), f = free(b);
                       return w.length ? w[0] : t.length ? t[0] : any([...f, ...f.slice(0, 3)]); },
    olive: (b, p) => best(b, p, 3),
    ember: (b, p) => best(b, p, 6)
  };

  // The rule cards for "Teach a robot". Each looks at the board and names columns, or none.
  const RULES = {
    win:    (b, p) => wins(b, p),
    block:  (b, p) => wins(b, other(p)),
    fork:   (b, p) => forks(b, p),
    middle: b => free(b).filter(c => c === 3),
    safe:   (b, p) => safe(b, p),
    left:   b => free(b).sort((x, y) => x - y).slice(0, 1),
    any:    b => free(b)
  };
  function runProgram(prog, b, p) {
    for (let i = 0; i < prog.length; i++) { const m = RULES[prog[i]](b, p); if (m.length) return { card: i, col: any(m) }; }
    return null;
  }
  // Plays one whole game. Result: 'win', 'loss', 'draw' or 'stuck' for the program (Sun).
  function match(prog, foe, sunFirst) {
    let b = empty(), p = sunFirst ? 1 : 2;
    while (true) {
      let c;
      if (p === 1) { const m = runProgram(prog, b, 1); if (!m) return 'stuck'; c = m.col; } else c = PLAYERS[foe](b, 2);
      b = drop(b, c, p);
      if (winLine(b)) return p === 1 ? 'win' : 'loss';
      if (full(b)) return 'draw';
      p = other(p);
    }
  }

  // Looks back through a lost game for the last move by p that a different choice could have saved.
  function turningPoint(moves, p, first) {
    for (let i = moves.length - 1; i >= 0; i--) {
      if ((i % 2 ? other(first) : first) !== p) continue;
      const b = replay(moves.slice(0, i), first), c = moves[i], q = other(p);
      const w = wins(b, p);
      if (w.length && !w.includes(c)) return { at: i, why: 'win', cols: w };
      const lost = x => canForce(drop(b, x, p), q, 2);
      if (!lost(c)) continue;
      const good = free(b).filter(x => !lost(x));
      if (!good.length) continue;
      const t = wins(b, q);
      if (t.length) return { at: i, why: 'block', cols: t };
      return { at: i, why: wins(drop(b, c, p), q).includes(c) ? 'gift' : 'trap', cols: good };
    }
    return null;
  }
  function replay(moves, first = 1) { let b = empty(), p = first; for (const c of moves) { b = drop(b, c, p); p = other(p); } return b; }

  return { W, H, at, other, empty, row, free, drop, winLine, full, wins, safe, forks, canForce, keepsForce, best, any, PLAYERS, RULES, runProgram, match, turningPoint, replay };
})();
if (typeof module !== 'undefined') module.exports = Four;
