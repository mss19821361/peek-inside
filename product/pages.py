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


def landing(brand, worlds):
    n_parts = sum(len(w['parts']) for w in worlds)
    cards = '\n'.join(
        f'<div class="card"><div class="emo">{e(w["emoji"])}</div><h3>{e(w["name"])}</h3>'
        f'<p>{e(w["tagline"])}</p><small>{len(w["parts"])} things to explore</small></div>'
        for w in worlds)
    buy = _buy(brand)
    open_cls = 'alt' if buy else 'main'
    body = f"""
<section class="hero">
  <div class="wrap">
    <img src="icon.png" alt="">
    <h1>{e(brand['name'])}</h1>
    <p>{e(brand['tagline'])} {len(worlds)} worlds and {n_parts} things to tap, explore and hear, for curious kids aged {e(brand['age_range'])}.</p>
    <div class="btns">{buy}<a class="btn {open_cls}" href="app/">Open the app</a></div>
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


def store_copy(brand, worlds):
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
        "a wow fact, a How and Why question and a small maths puzzle. No ads, no accounts, works offline.",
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
        '- No ads, no accounts, no tracking, no in-app purchases',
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
