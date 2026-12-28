/* Peek Inside — fun layer: stars, unlocking topics, "Find it!" game, tap reactions & sounds. */
(function () {
  const UNLOCK_COST = 30;      // stars needed to unlock a locked topic
  const WELCOME_STARS = 10;    // stars given the first time this feature runs
  const ROUNDS = 5;            // rounds in one "Find it!" game

  /* ---------- storage ---------- */
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  if (ls.get('peek.stars', null) == null) ls.set('peek.stars', WELCOME_STARS);
  const stars = () => ls.get('peek.stars', 0);
  const unlocked = () => ls.get('peek.unlocked', []);

  /* ---------- sounds (made on the fly, no files) ---------- */
  let ac = null;
  function ctx() {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f1, f2, dur, type, vol, delay) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, filter, f1, f2, vol, delay) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + (delay || 0), len = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = buf;
    const fl = a.createBiquadFilter(); fl.type = filter; fl.frequency.setValueAtTime(f1, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.3, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(a.destination); s.start(t); s.stop(t + dur + 0.05);
  }
  const SOUNDS = {
    pop() { tone(500, 900, 0.12, 'sine', 0.25); },
    ding() { tone(880, 0, 0.18, 'triangle', 0.3); tone(1320, 0, 0.3, 'triangle', 0.3, 0.12); },
    buzz() { tone(160, 120, 0.25, 'square', 0.08); },
    roar() { noise(0.9, 'lowpass', 700, 200, 0.5); tone(110, 60, 0.9, 'sawtooth', 0.12); },
    rumble() { noise(1.2, 'lowpass', 300, 80, 0.6); tone(60, 40, 1.2, 'sine', 0.3); },
    splash() { noise(0.5, 'highpass', 1500, 600, 0.35); noise(0.3, 'bandpass', 800, 300, 0.2, 0.1); },
    whoosh() { noise(0.7, 'bandpass', 300, 2500, 0.45); },
    zap() { tone(1400, 150, 0.25, 'sawtooth', 0.15); noise(0.15, 'highpass', 3000, 0, 0.2); },
    tweet() { tone(2000, 3200, 0.1, 'sine', 0.2); tone(2200, 3400, 0.1, 'sine', 0.2, 0.15); },
    beep() { tone(1000, 0, 0.08, 'square', 0.1); tone(1300, 0, 0.08, 'square', 0.1, 0.12); },
    boing() { tone(180, 600, 0.18, 'sine', 0.3); tone(600, 250, 0.25, 'sine', 0.25, 0.18); },
    music() { [523, 659, 784].forEach((f, i) => tone(f, 0, 0.22, 'triangle', 0.25, i * 0.11)); },
    fanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0, 0.3, 'triangle', 0.3, i * 0.13)); tone(1047, 0, 0.6, 'triangle', 0.3, 0.55); }
  };
  const play = name => { try { (SOUNDS[name] || SOUNDS.pop)(); } catch (e) {} };
  const RULES = [
    ['roar', /\b(t\.? ?rex|trex|jaguar|bear|lion|shark|orca|tiger|wolf|raptor|tyranno)/],
    ['rumble', /(volcan|magma|lava|erupt|earthquake|thunder|tornado|asteroid|avalanche|boring|digger|roadworks|crater|geyser|stomp)/],
    ['zap', /(lightning|electric|power|battery|spark|static|magnet|switch|socket|cable|fibre|wire|transformer|bulb|dynamo)/],
    ['music', /(music|note|guitar|trumpet|drum|xylophone|voice|song|piano|bell)/],
    ['tweet', /(bird|toucan|eagle|owl|parrot|archaeopteryx|chicken|hen|butterfly|bee|morpho|insect|pteranodon)/],
    ['splash', /(sea|ocean|water|river|rain|wave|lake|whale|dolphin|fish|seal|pool|tide|sewer|drain|irrigation|fountain|narwhal|penguin|plesiosaur|octopus|jelly|squid|turtle|coral)/],
    ['whoosh', /(rocket|plane|jet|engine|wind|comet|satellite|lift|train|metro|turbine|fan|wing|contrail|car\b|bike|bicycle|tractor|harvester|combine|tail|runway|aeroplane|ship|boat|crane)/],
    ['beep', /(computer|screen|code|cpu|processor|chip|router|robot|radar|keyboard|mouse|camera|cockpit|signal|binary|data|meter|clock|mast|tower|printer)/],
    ['boing', /(spring|frog|monkey|grasshopper|sloth|jump|sheep|pig|cow|dog|fox|mammal|walrus|kangaroo)/]
  ];
  function soundFor(p) {
    const s = `${p.id} ${p.name} ${p.short}`.toLowerCase();
    for (const [name, re] of RULES) if (re.test(s)) return name;
    return 'pop';
  }

  /* ---------- star counter + flying stars ---------- */
  function refreshCounters() {
    document.querySelectorAll('.starchip').forEach(e => { e.textContent = `⭐ ${stars()}`; });
  }
  function addStars(n, fromEl) {
    if (!n) return;
    ls.set('peek.stars', stars() + n);
    const chip = document.querySelector('.starchip');
    const r0 = fromEl && fromEl.getBoundingClientRect ? fromEl.getBoundingClientRect() : null;
    if (chip && r0) {
      const r1 = chip.getBoundingClientRect();
      for (let i = 0; i < Math.min(n, 5); i++) {
        const s = document.createElement('span'); s.className = 'flystar'; s.textContent = '⭐';
        s.style.left = (r0.left + r0.width / 2) + 'px'; s.style.top = (r0.top + r0.height / 3) + 'px';
        document.body.appendChild(s);
        setTimeout(() => { s.style.transform = `translate(${r1.left + r1.width / 2 - r0.left - r0.width / 2}px,${r1.top + r1.height / 2 - r0.top - r0.height / 3}px) scale(.6)`; s.style.opacity = '0.2'; }, 30 + i * 90);
        setTimeout(() => s.remove(), 900 + i * 90);
      }
      setTimeout(() => { refreshCounters(); chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump'); }, 700);
    } else refreshCounters();
    const plus = document.createElement('span'); plus.className = 'plusstars'; plus.textContent = `+${n} ⭐`;
    if (r0) { plus.style.left = (r0.left + r0.width / 2) + 'px'; plus.style.top = r0.top + 'px'; document.body.appendChild(plus); setTimeout(() => plus.remove(), 1300); }
  }

  /* ---------- tap reactions ---------- */
  function burst(emoji, el, count) {
    if (!el) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 3;
    for (let i = 0; i < (count || 8); i++) {
      const s = document.createElement('span'); s.className = 'burst'; s.textContent = emoji;
      const a = (i / (count || 8)) * Math.PI * 2 + Math.random() * 0.5, d = 60 + Math.random() * 60;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * d - 30).toFixed(0) + 'px');
      s.style.setProperty('--rot', ((Math.random() - 0.5) * 120).toFixed(0) + 'deg');
      document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
    }
  }
  function react(t, p, pinEl, world) {
    const snd = soundFor(p);
    play(snd);
    burst(p.emoji, pinEl, 8);
    if (world) world.querySelectorAll(`[data-part="${p.id}"]`).forEach(e => { e.classList.remove('react'); void e.getBoundingClientRect(); e.classList.add('react'); setTimeout(() => e.classList.remove('react'), 1300); });
    if (snd === 'roar' || snd === 'rumble') { const sc = document.querySelector('.scene'); if (sc) { sc.classList.remove('shake'); void sc.offsetWidth; sc.classList.add('shake'); setTimeout(() => sc.classList.remove('shake'), 700); } }
  }

  /* ---------- little dialog ---------- */
  function modal(html, buttons) {
    const m = document.createElement('div'); m.className = 'funmodal';
    m.innerHTML = `<div class="funbox">${html}<div class="funbtns">${buttons.map((b, i) => `<button class="btn ${b.primary ? 'primary' : ''}" data-i="${i}">${b.label}</button>`).join('')}</div></div>`;
    document.body.appendChild(m);
    m.querySelectorAll('button').forEach(b => b.onclick = () => { m.remove(); const f = buttons[+b.dataset.i].action; f && f(); });
    return m;
  }
  function confetti(host) {
    const c = document.createElement('div'); c.className = 'funconfetti';
    c.innerHTML = Array.from({ length: 50 }, () => `<i style="left:${Math.random() * 100}%;background:hsl(${Math.random() * 360},90%,60%);animation-delay:${(Math.random() * 0.6).toFixed(2)}s"></i>`).join('');
    (host || document.body).appendChild(c); setTimeout(() => c.remove(), 3200);
  }

  /* ---------- unlocking topics ---------- */
  function loadScript(id) {
    return new Promise(res => {
      const s = document.createElement('script'); s.src = `js/things/${id}.js`;
      s.onload = () => res(true); s.onerror = () => { s.remove(); res(false); };
      document.head.appendChild(s);
    });
  }
  function loadUnlocked(isLoaded, done) {
    const ids = unlocked().filter(id => !isLoaded(id));
    Promise.all(ids.map(loadScript)).then(() => done());
  }
  function lockTag(c) { return stars() >= UNLOCK_COST ? '✨ Tap to unlock!' : `🔒 ${UNLOCK_COST} ⭐ to unlock`; }
  function tryUnlock(c, isLoaded, rerender) {
    play('pop');
    const have = stars();
    if (have < UNLOCK_COST) {
      modal(`<div class="funbig">${c.emoji}</div><b>${c.name}</b><p>You need <b>${UNLOCK_COST - have} more ⭐</b> to unlock this!</p><p class="small">Earn stars by exploring new parts and playing 🔍 Find it!</p>`, [{ label: 'OK!', primary: true }]);
      return;
    }
    modal(`<div class="funbig">${c.emoji}</div><b>Unlock ${c.name}?</b><p>It costs <b>${UNLOCK_COST} ⭐</b>. You have ${have} ⭐.</p>`, [
      { label: 'Not now' },
      { label: `Unlock! 🔓`, primary: true, action: () => {
        loadScript(c.id).then(ok => {
          if (!ok || !isLoaded(c.id)) {
            modal(`<div class="funbig">🛠️</div><b>${c.name} is still being built!</b><p>Ask Dad to put it on your iPad. Your stars are safe!</p>`, [{ label: 'OK', primary: true }]);
            return;
          }
          ls.set('peek.stars', stars() - UNLOCK_COST);
          ls.set('peek.unlocked', unlocked().concat([c.id]));
          play('fanfare'); confetti();
          modal(`<div class="funbig">${c.emoji}</div><b>🎉 You unlocked ${c.name}!</b><p>Go and explore it!</p>`, [{ label: 'Later' }, { label: 'Explore now ➜', primary: true, action: () => { location.hash = '#/' + c.id; } }]);
          rerender();
        });
      } }
    ]);
  }

  /* ---------- "Find it!" game ---------- */
  let game = null;
  function sayPrompt(text) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const want = ((window.PEEK_CONFIG || {}).SPEECH_LANG || 'en-GB').toLowerCase();
      const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      u.voice = vs.find(v => v.lang.toLowerCase() === want && /enhanced|premium|natural/i.test(v.name)) || vs.find(v => v.lang.toLowerCase() === want) || vs[0] || null;
      u.rate = 1; u.pitch = 1.1;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function startGame(c) {
    endGame();
    const pool = c.t.parts.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(ROUNDS, c.t.parts.length));
    const bar = document.createElement('div'); bar.className = 'findbar';
    c.host.appendChild(bar);
    game = { c, pool, i: 0, tries: 0, found: 0, earned: 0, bar, busy: false };
    c.onStart && c.onStart();
    ask();
  }
  function ask() {
    const g = game, p = g.pool[g.i];
    g.tries = 0; g.busy = false;
    Object.values(g.c.pinEls).forEach(e => e.classList.remove('hintme', 'wrong'));
    g.bar.innerHTML = `<span class="fround">${g.i + 1} / ${g.pool.length}</span><span class="fq">🔍 Find: <b>“${p.short}”</b></span><button class="fx" aria-label="Stop game">✕</button><span class="ffeed"></span>`;
    g.bar.querySelector('.fx').onclick = () => endGame(true);
    sayPrompt(`Can you find: ${p.short}?`);
  }
  function feedback(text, cls) { const f = game.bar.querySelector('.ffeed'); f.className = 'ffeed ' + cls; f.textContent = text; }
  function onTap(id) {
    if (!game) return false;
    const g = game; if (g.busy) return true;
    const want = g.pool[g.i], pinEl = g.c.pinEls[id], p = g.c.t.parts.find(q => q.id === id);
    if (!p) return true;
    if (id === want.id) {
      g.busy = true; g.found++;
      const n = g.tries === 0 ? 2 : 1; g.earned += n;
      play('ding'); burst('⭐', pinEl, 10); react(g.c.t, p, null, g.c.world);
      addStars(n, pinEl);
      feedback(`✅ Yes! That’s the ${p.name}!`, 'good');
      sayPrompt(['Yes!', 'Brilliant!', 'Well done!', 'You found it!', 'Amazing!'][g.i % 5]);
      setTimeout(() => { if (!game) return; g.i++; g.i < g.pool.length ? ask() : finish(); }, 1600);
    } else {
      g.tries++; play('buzz');
      pinEl && (pinEl.classList.remove('wrong'), void pinEl.getBoundingClientRect(), pinEl.classList.add('wrong'));
      feedback(g.tries >= 2 ? '💡 Look for the glowing pin!' : `That’s the ${p.name}. Try again!`, 'bad');
      if (g.tries >= 2) g.c.pinEls[want.id].classList.add('hintme');
    }
    return true;
  }
  function finish() {
    const g = game;
    play('fanfare'); confetti(g.c.host);
    const box = document.createElement('div'); box.className = 'funmodal';
    box.innerHTML = `<div class="funbox"><div class="funbig">🔍</div><b>You found ${g.found} of ${g.pool.length}!</b><p>You earned <b>${g.earned} ⭐</b></p><div class="funbtns"><button class="btn" data-a="done">Done</button><button class="btn primary" data-a="again">Play again</button></div></div>`;
    document.body.appendChild(box);
    const c = g.c; endGame(true);
    box.querySelector('[data-a=done]').onclick = () => box.remove();
    box.querySelector('[data-a=again]').onclick = () => { box.remove(); startGame(c); };
  }
  function endGame(byUser) {
    if (!game) return;
    const g = game; game = null;
    g.bar.remove();
    Object.values(g.c.pinEls).forEach(e => e.classList.remove('hintme', 'wrong'));
    try { speechSynthesis.cancel(); } catch (e) {}
    g.c.onEnd && g.c.onEnd();
  }

  window.PeekFun = {
    UNLOCK_COST, stars, addStars, refreshCounters, play, react,
    loadUnlocked, tryUnlock, lockTag,
    startGame, endGame, onTap, playing: () => !!game
  };
})();
