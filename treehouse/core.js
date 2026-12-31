// The treehouse: shared things every game can use.
// To add a game: make games/<id>/, call Den.game({id, name, blurb, art, open}), add its script to index.html.
const Den = (() => {
  const KEY = 'treehouse-v1', games = [];
  let data = {};
  try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  // Each game keeps its own box of saved things: Den.store('four').wins = 3; Den.save()
  const store = id => data[id] || (data[id] = {});
  const $ = (s, el = document) => el.querySelector(s);

  const canTalk = 'speechSynthesis' in window;
  const speak = t => {
    if (!canTalk || !store('den').voice) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .92; speechSynthesis.speak(u);
  };

  let turn = 0;                       // goes up on every page change, so old timers know to stop
  const later = (fn, ms) => { const t = turn; return setTimeout(() => t === turn && fn(), ms); };
  const go = h => { location.hash === '#' + h ? route() : location.hash = h; };

  function route() {
    turn++;
    if (canTalk) speechSynthesis.cancel();
    const h = location.hash.slice(1), g = games.find(g => h === g.id || h.startsWith(g.id + '-'));
    const home = !g && h !== 'grownups';
    $('#home').hidden = !home; $('#grownups').hidden = h !== 'grownups'; $('#view').hidden = !g;
    $('#bar').hidden = home;
    if (g) {
      const sub = h.slice(g.id.length + 1);
      $('#title').textContent = g.name; $('#back').dataset.to = sub ? g.id : '';
      try { g.open($('#view'), sub); }
      catch (e) { $('#view').innerHTML = '<p style="padding:24px"></p>'; $('#view p').textContent = 'This game could not open. Show this to a grown-up: ' + e; }
    } else { $('#title').textContent = 'For grown-ups'; $('#back').dataset.to = ''; $('#view').innerHTML = ''; }
    scrollTo(0, 0);
  }

  function voiceButton() {
    const on = !!store('den').voice;
    $('#voice').hidden = !canTalk; $('#voice').setAttribute('aria-pressed', on);
    $('#voice span').textContent = on ? 'Voice on' : 'Voice off';
  }

  function start() {
    $('#rooms').innerHTML = games.map(g => `<button class="room" data-go="${g.id}">${g.art}<b>${g.name}</b><small>${g.blurb}</small></button>`).join('')
      + Array.from({ length: Math.max(1, 3 - games.length) }, () => `<div class="room shut"><i></i><b>Empty room</b><small>A new game moves in later</small></div>`).join('');
    document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
    $('#back').onclick = () => go($('#back').dataset.to);
    $('#voice').onclick = () => { store('den').voice = !store('den').voice; save(); voiceButton(); store('den').voice ? speak('I will read to you.') : speechSynthesis.cancel(); };
    let sure = 0;
    $('#reset').onclick = e => {
      if (!sure) { sure = 1; e.target.textContent = 'Tap again to erase everything'; setTimeout(() => { sure = 0; e.target.textContent = 'Erase saved progress'; }, 4000); return; }
      data = {}; save(); sure = 0; e.target.textContent = 'Erased'; voiceButton();
    };
    voiceButton(); addEventListener('hashchange', route); route();
  }
  return { game: g => games.push(g), store, save, speak, later, go, start, $ };
})();
