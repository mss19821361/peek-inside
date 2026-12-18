"""Landing page, privacy page and store copy for the product build.

Used by tools/build_product.py. Edit the wording here; the world list, part
counts and names come from the model files, so they stay up to date by themselves.
"""
from html import escape as e

STYLE = """
:root { --ink:#18324a; --sky:%(theme)s; --font: ui-rounded, "SF Pro Rounded", "Nunito", system-ui, -apple-system, "Segoe UI", sans-serif; }
* { box-sizing: border-box; }
body { margin:0; font-family:var(--font); color:var(--ink); background:#f4fbff; line-height:1.5; }
a { color:#0b6fa4; }
.wrap { max-width: 1040px; margin: 0 auto; padding: 0 20px; }
.hero { background: linear-gradient(var(--sky), #a9e3fb); color:#fff; text-align:center; padding: 56px 0 64px; }
.hero img { width: 96px; height: 96px; border-radius: 22px; box-shadow: 0 6px 18px rgba(0,0,0,.15); }
.hero h1 { font-size: clamp(36px, 7vw, 64px); margin: 14px 0 6px; font-weight: 900; text-shadow: 0 3px 0 rgba(0,0,0,.12); }
.hero p { font-size: clamp(18px, 2.6vw, 23px); margin: 0 auto 26px; max-width: 640px; }
.btns { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.btn { display:inline-block; padding: 14px 26px; border-radius: 999px; font-weight: 800; font-size: 19px; text-decoration:none; }
.btn.main { background:#ffcc33; color:#4a3300; box-shadow: 0 4px 0 #d9a400; }
.btn.alt { background: rgba(255,255,255,.9); color: var(--ink); }
.price { margin-top: 14px; font-weight: 700; opacity: .95; }
h2 { font-size: 30px; text-align:center; margin: 48px 0 8px; }
.sub { text-align:center; margin: 0 0 24px; opacity:.8; }
.grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.card { background:#fff; border-radius: 18px; padding: 18px; box-shadow: 0 2px 10px rgba(24,50,74,.08); }
.card .emo { font-size: 40px; }
.card h3 { margin: 6px 0 2px; font-size: 20px; }
.card p { margin: 0; opacity:.8; }
.card .free { display:inline-block; margin-left:6px; padding:1px 8px; border-radius:999px; background:#2ecc71; color:#fff; font-size:13px; vertical-align:middle; }
.key { font: 800 clamp(20px, 5vw, 30px) ui-monospace, Menlo, monospace; letter-spacing: 1px; background:#fff; border: 3px dashed #5cc4f2; border-radius: 14px; padding: 14px; text-align:center; margin: 12px 0; user-select: all; -webkit-user-select: all; }
input.keyin { width:100%%; font: 700 20px ui-monospace, Menlo, monospace; padding: 12px 14px; border-radius: 12px; border: 2px solid #b8dff3; text-transform: uppercase; }
.msg { min-height: 1.5em; font-weight: 700; }
.card small { display:block; margin-top: 8px; font-weight: 700; color:#0b6fa4; }
.feats { display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.feat { background:#fff; border-radius: 18px; padding: 18px 20px; }
.feat b { display:block; font-size: 18px; margin-bottom: 4px; }
details { background:#fff; border-radius: 14px; padding: 14px 18px; margin-bottom: 10px; }
summary { font-weight: 800; cursor: pointer; }
footer { margin-top: 56px; padding: 26px 0 40px; text-align:center; font-size: 15px; opacity:.75; }
"""


def _page(brand, title, body):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(brand['tagline'])}">
<meta property="og:title" content="{e(brand['name'])}">
<meta property="og:description" content="{e(brand['tagline'])}">
<link rel="icon" type="image/png" href="icon.png">
<style>{STYLE % {'theme': brand['theme_color']}}</style>
</head>
<body>
{body}
<footer class="wrap">{_footer(brand)}</footer>
</body>
</html>
"""


def _footer(brand):
    bits = [f'<a href="privacy.html">Privacy</a>']
    if brand.get('contact_email'):
        bits.append(f'<a href="mailto:{e(brand["contact_email"])}">Contact</a>')
    if brand.get('seller_name'):
        bits.append(f'&copy; {e(brand["seller_name"])}')
    return ' &middot; '.join(bits)


def _buy(brand):
    if brand.get('buy_url'):
        label = f"Get all worlds for {e(brand['price'])}" if brand.get('price') else 'Get all worlds'
        return f'<a class="btn main" href="{e(brand["buy_url"])}">{label}</a>'
    return ''


def landing(brand, worlds, paid_ids=()):
    n_parts = sum(len(w['parts']) for w in worlds)
    free_tag = lambda w: ' <span class="free">Free</span>' if paid_ids and w['id'] not in paid_ids else ''
    cards = '\n'.join(
        f'<div class="card"><div class="emo">{e(w["emoji"])}</div><h3>{e(w["name"])}{free_tag(w)}</h3>'
        f'<p>{e(w["tagline"])}</p><small>{len(w["parts"])} things to explore</small></div>'
        for w in worlds)
    buy = _buy(brand)
    open_cls = 'alt' if buy else 'main'
    n_free = len(worlds) - len(paid_ids)
    open_label = f'Try {n_free} worlds free' if paid_ids else 'Open the app'
    price_line = (f'<p class="price">Try {n_free} worlds free. Unlock all {len(worlds)} with one payment'
                  f'{" of " + e(brand["price"]) if brand.get("price") else ""}: no subscription, no ads.</p>') if paid_ids else ''
    body = f"""
<section class="hero">
  <div class="wrap">
    <img src="icon.png" alt="">
    <h1>{e(brand['name'])}</h1>
    <p>{e(brand['tagline'])} {len(worlds)} worlds and {n_parts} things to tap, explore and hear, for curious kids aged {e(brand['age_range'])}.</p>
    <div class="btns">{buy}<a class="btn {open_cls}" href="app/">{open_label}</a></div>
    {price_line}
  </div>
</section>
<main class="wrap">
  <h2>Pick a world, then peek at what is inside</h2>
  <p class="sub">Tap a part to find out what it is, how it works and a wow fact. Every card can be read aloud.</p>
  <div class="grid">
{cards}
  </div>

  <h2>Made for young explorers</h2>
  <p class="sub">Calm, curious screen time with nothing to distract.</p>
  <div class="feats">
    <div class="feat"><b>🔊 Read to me</b>Every card is narrated with a warm, natural voice, so early readers can explore on their own.</div>
    <div class="feat"><b>❓ How and Why</b>Each part comes with a curious question and its answer, to spark the next question.</div>
    <div class="feat"><b>🧮 Think &amp; Count</b>Small maths and logic puzzles hidden in every card.</div>
    <div class="feat"><b>🏆 Find them all</b>Explored parts turn green. Find every part in a world to win its trophy.</div>
    <div class="feat"><b>✈️ Works offline</b>Add it to the home screen once, then take it on the plane, the train or the car.</div>
    <div class="feat"><b>🔒 No ads, no accounts, no tracking</b>Nothing to sign up for, and nothing about your child leaves the device.</div>
  </div>

  <h2>Questions</h2>
  <p class="sub">&nbsp;</p>
  <details><summary>Which devices does it work on?</summary>
    <p>Any iPad, iPhone, Android tablet or phone, and any computer with a modern browser. It is a web app, so there is nothing to download from an app store.</p></details>
  <details><summary>How do I put it on the home screen?</summary>
    <p>On an iPad or iPhone, open the app in Safari, tap the Share button, then <i>Add to Home Screen</i>. On Android, open it in Chrome and tap <i>Install app</i> or <i>Add to Home screen</i> in the menu. It then opens full screen with its own icon.</p></details>
  <details><summary>Does it need the internet?</summary>
    <p>Only the first time. After that it keeps working offline. If a recording has not been downloaded yet, the device's own voice reads the card instead.</p></details>
  <details><summary>What age is it for?</summary>
    <p>It is written for children aged {e(brand['age_range'])}. Younger children enjoy it with a grown-up, and the "Try this!" experiments are made to do together.</p></details>
  <details><summary>I bought it. How do I unlock it on another device?</summary>
    <p>After paying you get an unlock key. On any device, open the app, tap a locked world and type the key. On an iPad, do this inside the home-screen app too, because it keeps its own storage.</p></details>
  <details><summary>Who made it?</summary>
    <p>A parent, who first built it for their own child. All texts and pictures are original.</p></details>
</main>
"""
    return _page(brand, f"{brand['name']}: explore how things work", body)


def privacy(brand):
    contact = (f'Questions: <a href="mailto:{e(brand["contact_email"])}">{e(brand["contact_email"])}</a>.'
               if brand.get('contact_email') else '')
    seller = e(brand['seller_name']) if brand.get('seller_name') else 'We'
    body = f"""
<section class="hero"><div class="wrap"><h1>Privacy</h1><p>{e(brand['name'])}</p></div></section>
<main class="wrap">
  <div class="feat">
  <p><b>The short version: the app collects nothing.</b></p>
  <p>{e(brand['name'])} has no accounts, no ads, no analytics and no tracking. It does not ask for a name, an email, the microphone, the camera or the location.</p>
  <p>Which parts your child has explored is saved only on the device itself (in the browser's local storage), so the green ticks and trophies are remembered. It is never sent anywhere. Clearing the browser's website data deletes it.</p>
  <p>The app loads its files only from this website. Like every website, the hosting provider briefly keeps standard server logs (such as IP address and time of visit) to keep the site running. {seller} do not use them to identify anyone.</p>
  <p>If you buy the full version, the payment is handled by our payment provider, which acts as the seller of record. They receive the details you enter at checkout under their own privacy policy. We receive only what is needed to deliver your purchase.</p>
  <p>{contact}</p>
  </div>
</main>
"""
    return _page(brand, f"Privacy: {brand['name']}", body)


def store_copy(brand, worlds, paid_ids=()):
    n_parts = sum(len(w['parts']) for w in worlds)
    lines = [
        f"# {brand['name']}: store copy",
        '',
        'Paste these into the shop or merchant product page. Generated by tools/build_product.py.',
        '',
        '## Product name',
        '',
        brand['name'],
        '',
        '## One-line description (under 80 characters)',
        '',
        brand['tagline'],
        '',
        '## Short description',
        '',
        f"{len(worlds)} explorable worlds for curious kids aged {brand['age_range']}. Tap inside an airport, "
        f"a volcano, the human body and more: {n_parts} parts to discover, each with a narrated card, "
        'a wow fact, a How and Why question and a small maths puzzle. No ads, no accounts, works offline.'
        + (f' Try {len(worlds) - len(paid_ids)} worlds free, then unlock them all with one payment.' if paid_ids else ''),
        '',
        '## Long description',
        '',
        f"What is inside a volcano? How does a plane find the runway in fog? Why does your heart beat faster "
        f"when you run? {brand['name']} lets children find out by tapping inside detailed, friendly "
        "drawings of real places and things.",
        '',
        'Every part opens a card that explains what it is, how it works and a wow fact, and a warm, natural '
        'voice reads it aloud, so children who are still learning to read can explore on their own. '
        'Explored parts turn green, and finding every part in a world wins its trophy.',
        '',
        'Inside:',
        '',
    ]
    lines += [f"- {w['emoji']} **{w['name']}** ({len(w['parts'])} parts): {', '.join(w['parts'])}" for w in worlds]
    lines += [
        '',
        'Made for families:',
        '',
        '- Read-aloud narration on every card',
        '- "How and Why" questions and "Think & Count" puzzles',
        '- Works on iPad, iPhone, Android and computers, and offline after the first visit',
        ('- No ads, no accounts, no tracking, no subscription: one payment unlocks every world'
         if paid_ids else '- No ads, no accounts, no tracking, no in-app purchases'),
        '',
        '## Keywords',
        '',
        'kids science app, how things work, STEM for kids, educational app ages 6-9, human body for kids, '
        'volcano for kids, solar system for kids, dinosaurs for kids, read aloud, offline learning',
        '',
        '## Category',
        '',
        'Education, Kids (digital product, fully automated delivery)',
        '',
    ]
    return '\n'.join(lines)


def unlock(brand, free, paid):
    """app/unlock.html: buy, or enter a key. Stripe sends buyers back here with ?session_id=."""
    buy = (f'<a class="btn main" href="{e(brand["buy_url"])}">Unlock all worlds'
           f'{" for " + e(brand["price"]) if brand.get("price") else ""}</a>') if brand.get('buy_url') else \
        '<p><b>Unlocking is not on sale yet.</b></p>'
    locked = ', '.join(f'{w["emoji"]} {e(w["name"])}' for w in paid)
    body = f"""
<section class="hero" id="hero"><div class="wrap">
  <h1>🔒 Unlock every world</h1>
  <p>Your free worlds: {', '.join(e(w['name']) for w in free)}. Unlock {len(paid)} more: {locked}.</p>
  <div class="btns">{buy}<a class="btn alt" href="./">Back to the app</a></div>
</div></section>
<main class="wrap">
  <div id="done" class="feat" hidden>
    <h2 style="margin-top:0">🎉 Thank you! Everything is unlocked.</h2>
    <p>This is your unlock key. Save it (take a screenshot or email it to yourself). You need it to unlock the app on another device, or in the home-screen app on an iPad.</p>
    <div class="key" id="key"></div>
    <div class="btns"><a class="btn main" href="./">Open the app</a></div>
  </div>
  <div id="enter" class="feat">
    <h2 style="margin-top:0">Already bought it?</h2>
    <p>Type your unlock key to unlock this device.</p>
    <form id="f"><input class="keyin" id="k" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-IJKL-MNOP-QRST-UVW">
    <p class="btns" style="justify-content:flex-start"><button class="btn main" style="border:0">Unlock</button></p></form>
    <p class="msg" id="msg"></p>
  </div>
</main>
<script>
(function () {{
  function save(key) {{
    try {{ localStorage.setItem('cc_key', key); }} catch (e) {{}}
    document.cookie = 'cc_key=' + encodeURIComponent(key) + '; Max-Age=315360000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
  }}
  function done(key) {{
    save(key);
    document.getElementById('key').textContent = key;
    document.getElementById('done').hidden = false;
    document.getElementById('enter').hidden = true;
    document.getElementById('hero').hidden = true;
  }}
  var msg = document.getElementById('msg');
  var sid = new URLSearchParams(location.search).get('session_id');
  if (sid) {{
    msg.textContent = 'Unlocking...';
    fetch('/api/license?session_id=' + encodeURIComponent(sid)).then(function (r) {{ return r.json(); }}).then(function (j) {{
      if (j.key) done(j.key);
      else msg.textContent = j.error === 'not_paid' ? 'The payment has not gone through yet. Reload this page in a minute.' : 'Sorry, that did not work (' + j.error + '). Please contact us.';
    }}).catch(function () {{ msg.textContent = 'No connection. Reload this page when you are online.'; }});
  }}
  document.getElementById('f').onsubmit = function (ev) {{
    ev.preventDefault();
    var key = document.getElementById('k').value.trim();
    msg.textContent = 'Checking...';
    fetch('/api/check?key=' + encodeURIComponent(key)).then(function (r) {{ return r.json(); }}).then(function (j) {{
      if (j.ok) done(key.toUpperCase()); else msg.textContent = 'That key does not look right. Check it and try again.';
    }}).catch(function () {{ msg.textContent = 'No connection. Try again when you are online.'; }});
  }};
}})();
</script>
"""
    page = _page(brand, f"Unlock: {brand['name']}", body)
    return page.replace('href="privacy.html"', 'href="../privacy.html"').replace('href="icon.png"', 'href="../icon.png"')
