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

  /* Recorded Playful-voice clues: one file per topic in audio-playful/find/<topic>.mp3,
     clip start/length (seconds) below. Falls back to the device voice if a file is missing. */
  const FIND_IDX = {"airport":{"runway":[0.0,2.39],"takeoff":[3.19,2.13],"taxiway":[6.12,2.5],"apron":[9.42,2.15],"terminal":[12.37,2.33],"jetbridge":[15.5,2.3],"airplane":[18.6,2.05],"baggage":[21.45,2.45],"tower":[24.7,2.09],"radar":[27.59,1.98],"windsock":[30.38,2.24],"lights":[33.42,1.88],"hangar":[36.1,2.41],"fire":[39.31,2.58],"fuel":[42.69,2.07],"bus":[45.56,1.77],"carpark":[48.13,1.81],"train":[50.74,1.83]},"body":{"brain":[0.0,1.86],"eyes":[2.66,1.34],"ears":[4.8,1.92],"nose":[7.52,2.18],"mouth":[10.5,1.69],"lungs":[12.98,1.73],"heart":[15.51,1.94],"blood":[18.25,1.66],"stomach":[20.71,1.49],"liver":[23.01,1.86],"smallint":[25.66,1.98],"largeint":[28.45,1.58],"kidneys":[30.83,1.69],"bladder":[33.31,1.81],"bones":[35.93,1.43],"muscles":[38.15,1.54],"nerves":[40.49,1.96],"skin":[43.25,1.81]},"computer":{"screen":[0.0,2.01],"camera":[2.81,1.41],"code":[5.01,2.26],"safety":[8.07,1.9],"keyboard":[10.77,1.96],"mouse":[13.54,1.75],"cpu":[16.09,1.81],"ram":[18.7,1.54],"ssd":[21.03,1.83],"battery":[23.67,1.56],"fan":[26.03,1.47],"binary":[28.3,1.96],"router":[31.06,2.07],"email":[33.93,1.71],"tower":[36.44,1.86],"satellite":[39.09,1.79],"seacable":[41.69,1.83],"datacentre":[44.32,1.81]},"dinosaurs":{"trex":[0.0,1.98],"triceratops":[2.78,2.01],"stegosaurus":[5.59,2.13],"brachiosaurus":[8.52,2.09],"raptor":[11.41,1.66],"pteranodon":[13.88,1.73],"plesiosaur":[16.41,1.56],"ankylosaurus":[18.76,1.47],"parasaurolophus":[21.03,1.96],"nest":[23.8,1.71],"mammal":[26.3,1.79],"archaeopteryx":[28.9,2.15],"ferns":[31.85,1.86],"asteroid":[34.51,1.98],"footprints":[37.29,1.58],"layers":[39.67,2.03],"fossil":[42.5,1.96],"dig":[45.26,2.26]},"electricity":{"plant":[0.0,2.07],"pylons":[2.87,2.07],"transformer":[5.74,2.13],"solar":[8.67,2.26],"meter":[11.73,1.92],"wires":[14.45,1.98],"switch":[17.24,2.47],"bulb":[20.51,2.3],"battery":[23.62,1.96],"static":[26.38,1.83],"magnet":[29.01,1.86],"compass":[31.67,1.83],"motor":[34.3,2.24],"toaster":[37.34,1.96],"socket":[40.11,1.98],"electromagnet":[42.89,2.15],"car":[45.85,1.83],"dynamo":[48.48,1.56]},"farm":{"wheat":[0.0,1.66],"combine":[2.46,1.86],"scarecrow":[5.12,1.58],"tractor":[7.5,1.83],"mill":[10.13,1.79],"barn":[12.73,1.64],"milk":[15.17,1.81],"cows":[17.78,2.01],"sheep":[20.59,1.45],"dog":[22.84,1.73],"pigs":[25.37,1.62],"chickens":[27.79,1.79],"greenhouse":[30.38,1.69],"orchard":[32.86,1.47],"potatoes":[35.14,1.75],"irrigation":[37.69,1.58],"compost":[40.06,2.2],"shop":[43.06,2.05]},"insects":{"body":[0.0,2.03],"bee":[2.83,1.92],"hive":[5.55,1.83],"flower":[8.18,1.98],"butterfly":[10.97,1.64],"caterpillar":[13.41,1.6],"chrysalis":[15.81,2.07],"ladybird":[18.68,1.71],"ant":[21.18,1.98],"nest":[23.97,1.83],"dragonfly":[26.6,1.71],"grasshopper":[29.11,1.62],"firefly":[31.53,1.73],"spider":[34.06,1.58],"beetle":[36.44,1.71],"mantis":[38.94,1.64],"stick":[41.39,2.13],"worm":[44.32,1.83]},"machines":{"lever":[0.0,1.73],"pulley":[2.53,1.81],"wheel":[5.14,1.92],"ramp":[7.86,1.69],"wedge":[10.35,1.94],"screw":[13.09,2.11],"waterwheel":[16.0,1.41],"windmill":[18.21,1.34],"crane":[20.35,2.2],"bicycle":[23.35,1.71],"gears":[25.86,1.49],"spring":[28.15,1.54],"printer":[30.49,1.66],"steam":[32.95,2.26],"clock":[36.01,1.83],"press":[38.65,1.73],"robot":[41.17,1.69],"inventor":[43.66,2.2]},"ocean":{"tides":[0.0,1.94],"waves":[2.74,1.58],"dolphin":[5.12,1.94],"plankton":[7.86,2.28],"turtle":[10.94,1.86],"whale":[13.6,2.01],"reef":[16.41,2.09],"fish":[19.3,1.77],"diver":[21.87,1.73],"octopus":[24.39,1.92],"shark":[27.11,1.66],"jellyfish":[29.58,1.88],"submarine":[32.26,1.56],"squid":[34.61,1.98],"angler":[37.4,1.75],"vent":[39.95,2.05],"trench":[42.79,1.83],"zones":[45.43,1.81]},"plane":{"cockpit":[0.0,1.92],"radar":[2.72,1.73],"cabin":[5.25,1.98],"window":[8.03,1.71],"galley":[10.54,1.69],"toilet":[13.02,1.49],"masks":[15.32,2.01],"cargo":[18.12,1.49],"gear":[20.42,1.83],"fuel":[23.05,1.69],"engine":[25.54,2.24],"wing":[28.58,1.73],"blackbox":[31.1,2.01],"apu":[33.91,1.9],"tail":[36.61,1.96],"contrail":[39.37,2.01],"sky":[42.18,1.56],"lightning":[44.53,1.98]},"polar":{"icesheet":[0.0,1.88],"station":[2.68,2.3],"icecore":[5.78,2.13],"penguins":[8.71,1.54],"iceberg":[11.05,1.49],"seal":[13.34,2.01],"orca":[16.15,1.77],"krill":[18.72,2.05],"sun":[21.57,1.88],"seaice":[24.25,1.64],"bear":[26.69,1.66],"fox":[29.15,2.09],"igloo":[32.04,1.86],"aurora":[34.7,1.64],"northpole":[37.14,1.58],"narwhal":[39.52,2.01],"walrus":[42.33,1.77],"icebreaker":[44.9,1.86]},"praise":{"p0":[0.0,0.49],"p1":[1.29,0.68],"p2":[2.77,0.7],"p3":[4.28,0.79],"p4":[5.87,0.73]},"rainforest":{"emergent":[0.0,1.64],"canopy":[2.44,1.64],"understory":[4.89,1.54],"floor":[7.22,1.75],"roots":[9.77,1.83],"leaves":[12.41,1.79],"rain":[15.0,2.28],"river":[18.08,1.86],"jaguar":[20.74,1.71],"frog":[23.24,1.77],"toucan":[25.81,1.73],"sloth":[28.34,1.69],"monkey":[30.83,1.86],"leafcutter":[33.48,1.56],"morpho":[35.84,1.58],"bromeliad":[38.22,1.98],"snake":[41.0,1.56],"medicine":[43.36,1.92]},"rocks":{"cave":[0.0,1.92],"stalactites":[2.72,1.64],"stalagmites":[5.16,1.86],"bats":[7.82,1.92],"art":[10.54,1.94],"lake":[13.28,1.73],"shells":[15.81,1.98],"layers":[18.59,1.69],"erosion":[21.08,1.96],"soil":[23.84,2.26],"magma":[26.9,1.86],"marble":[29.56,1.92],"crystals":[32.28,1.92],"gold":[35.0,2.09],"coal":[37.89,2.35],"diamonds":[41.03,1.73],"mine":[43.56,1.77],"collector":[46.13,2.05]},"ship":{"bridge":[0.0,1.77],"radar":[2.57,2.07],"funnel":[5.44,1.62],"pool":[7.86,1.73],"lifeboats":[10.39,2.26],"cabins":[13.45,1.64],"restaurant":[15.89,1.92],"galley":[18.61,1.64],"theatre":[21.06,1.41],"engine":[23.26,1.66],"water":[25.73,2.77],"ballast":[29.3,1.98],"propeller":[32.09,1.77],"rudder":[34.66,1.66],"anchor":[37.12,1.81],"thruster":[39.73,1.66],"bulb":[42.2,1.6],"hull":[44.6,2.11]},"skyscraper":{"foundations":[0.0,1.81],"core":[2.61,1.79],"lift":[5.21,2.07],"liftmotor":[8.07,1.79],"stairs":[10.67,1.75],"glass":[13.22,1.66],"cleaners":[15.68,1.49],"damper":[17.97,1.66],"deck":[20.44,1.83],"spire":[23.07,1.81],"warninglight":[25.69,2.05],"wind":[28.53,2.15],"water":[31.49,2.09],"offices":[34.38,1.71],"homes":[36.89,1.49],"garden":[39.18,1.49],"crane":[41.47,1.96],"frame":[44.23,1.86]},"sound":{"ear":[0.0,1.56],"eardrum":[2.36,2.41],"cochlea":[5.57,1.79],"waves":[8.16,2.3],"voice":[11.26,2.24],"mic":[14.3,2.09],"speaker":[17.19,2.03],"drum":[20.02,1.81],"guitar":[22.63,1.92],"trumpet":[25.35,1.45],"xylophone":[27.61,1.96],"notes":[30.37,1.79],"loud":[32.96,1.81],"echo":[35.57,1.96],"speed":[38.34,1.69],"animals":[40.82,1.9],"tincan":[43.52,1.77],"space":[46.09,1.66]},"space":{"sun":[0.0,1.81],"mercury":[2.61,2.35],"venus":[5.76,1.69],"earth":[8.25,1.22],"moon":[10.26,1.86],"mars":[12.92,1.54],"asteroids":[15.25,1.92],"jupiter":[17.97,1.69],"saturn":[20.46,1.81],"uranus":[23.07,1.88],"neptune":[25.75,1.79],"pluto":[28.34,1.66],"comet":[30.81,2.2],"iss":[33.8,1.69],"rocket":[36.29,1.88],"astronaut":[38.97,1.62],"telescope":[41.39,1.98],"stars":[44.17,1.79]},"trains":{"passenger":[0.0,2.01],"cab":[2.81,1.77],"highspeed":[5.38,2.11],"freight":[8.29,1.98],"steam":[11.07,1.81],"wires":[13.69,2.09],"rails":[16.58,2.05],"points":[19.42,2.09],"signals":[22.31,2.05],"crossing":[25.16,2.26],"platform":[28.22,1.94],"station":[30.97,2.39],"clock":[34.15,1.88],"footbridge":[36.83,1.79],"signalbox":[39.42,2.15],"tunnel":[42.38,1.96],"bridge":[45.14,1.6],"depot":[47.54,2.2]},"undercity":{"road":[0.0,1.71],"trafficlight":[2.51,1.66],"manhole":[4.97,2.01],"water":[7.78,2.22],"sewer":[10.79,1.66],"gas":[13.26,1.73],"power":[15.79,2.13],"fibre":[18.72,1.98],"heating":[21.5,2.22],"drain":[24.52,1.77],"metro":[27.09,1.83],"station":[29.73,1.86],"tbm":[32.38,2.22],"foundations":[35.4,2.13],"carpark":[38.34,1.94],"roots":[41.08,1.71],"ruins":[43.58,1.88],"roadworks":[46.26,1.58]},"volcano":{"crater":[0.0,1.73],"ash":[2.53,2.28],"lightning":[5.61,1.98],"bombs":[8.39,2.13],"vent":[11.33,1.96],"sidevent":[14.09,1.9],"magma":[16.79,2.41],"layers":[20.0,1.94],"mantle":[22.74,2.24],"plates":[25.78,2.43],"lava":[29.01,2.11],"steam":[31.93,1.81],"geyser":[34.54,1.81],"island":[37.15,1.58],"rocks":[39.53,2.3],"farms":[42.63,2.35],"scientist":[45.78,1.86],"sleeping":[48.44,1.58]},"weather":{"sun":[0.0,1.94],"evaporation":[2.74,2.22],"clouds":[5.76,1.98],"rain":[8.54,2.07],"snow":[11.41,1.77],"hail":[13.98,2.26],"lightning":[17.05,2.26],"rainbow":[20.11,2.15],"wind":[23.06,1.49],"river":[25.35,1.77],"sea":[27.93,2.2],"fog":[30.92,1.77],"tornado":[33.49,2.09],"station":[36.38,1.73],"balloon":[38.91,1.58],"satellite":[41.29,2.2],"ground":[44.29,1.98],"sky":[47.07,1.92]}};
  // Clips are cut out of the topic file with Web Audio (exact start/stop, works on iPad).
  const bufs = {};
  let clipSrc = null, clipSeq = 0;
  function loadBuf(tid) {
    if (bufs[tid]) return bufs[tid];
    const c = ctx(); if (!c) return Promise.reject();
    bufs[tid] = fetch(`audio-playful/find/${tid}.mp3`)
      .then(r => { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
      .then(ab => new Promise((ok, no) => c.decodeAudioData(ab, ok, no)));
    bufs[tid].catch(() => { delete bufs[tid]; });
    return bufs[tid];
  }
  function sayClip(tid, id, text) {
    const m = (FIND_IDX[tid] || {})[id];
    stopClip();
    try { speechSynthesis.cancel(); } catch (e) {}
    if (!m) { sayPrompt(text, true); return; }
    const c = ctx(); if (!c) { sayPrompt(text, true); return; }
    const seq = ++clipSeq;
    loadBuf(tid).then(buf => {
      if (seq !== clipSeq) return;
      const s = c.createBufferSource(); s.buffer = buf; s.connect(c.destination);
      s.start(0, m[0], m[1] + 0.1); clipSrc = s;
    }).catch(() => { if (seq === clipSeq) sayPrompt(text, true); });
  }
  function stopClip() { clipSeq++; if (clipSrc) { try { clipSrc.stop(); } catch (e) {} clipSrc = null; } }
  function sayPrompt(text, direct) {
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
    loadBuf(c.t.id); loadBuf('praise');
    ask();
  }
  function ask() {
    const g = game, p = g.pool[g.i];
    g.tries = 0; g.busy = false;
    Object.values(g.c.pinEls).forEach(e => e.classList.remove('hintme', 'wrong'));
    g.bar.innerHTML = `<span class="fround">${g.i + 1} / ${g.pool.length}</span><span class="fq">🔍 Find: <b>“${p.short}”</b></span><button class="fx" aria-label="Stop game">✕</button><span class="ffeed"></span>`;
    g.bar.querySelector('.fx').onclick = () => endGame(true);
    sayClip(g.c.t.id, p.id, `Find this one! ${p.short}`);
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
      sayClip('praise', 'p' + (g.i % 5), ['Yes!', 'Brilliant!', 'Well done!', 'You found it!', 'Amazing!'][g.i % 5]);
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
    stopClip();
    g.c.onEnd && g.c.onEnd();
  }

  window.PeekFun = {
    UNLOCK_COST, stars, addStars, refreshCounters, play, react,
    loadUnlocked, tryUnlock, lockTag,
    startGame, endGame, onTap, playing: () => !!game
  };
})();
