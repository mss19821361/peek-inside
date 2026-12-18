"""Build the product version of the app: a clean copy to sell, made from this repo.

    python3 tools/build_product.py                # writes build/product/
    python3 tools/build_product.py --out some/dir

What it does (the family version in this repo is never changed):
  * copies the app into  <out>/site/app/
  * leaves out the family mailbox (js/ask.js, js/config.js, answers.txt, answers/)
  * renames the app everywhere to the name in product/brand.json
  * hides the "Coming soon" tiles unless brand.json says show_coming_soon: true
  * writes a landing page (<out>/site/index.html) and a privacy page
  * writes store copy (<out>/store-copy.md) for the shop / merchant listing
  * paid unlock (when brand.json lists "free_worlds"): the other worlds are
    locked until bought. Writes <out>/worker.js and <out>/wrangler.jsonc so the
    site deploys as a Cloudflare Worker that serves paid files only to buyers.
    See product/worker/README.md.
  * stops with an error if any personal text is left in the copy: the email and
    signature from js/config.js, the old name, and every line of
    product/private-words.txt (one word per line, e.g. your child's name;
    that file is ignored by git so it is never published)

Upload <out>/site/ to any static host (GitHub Pages, Netlify, Cloudflare Pages).
Needs Python 3.9+ and Node.js.
"""
import argparse, hashlib, html, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OLD_NAMES = ['Peek Inside!', 'Peek Inside']
LEFT_OUT = {'js/ask.js', 'js/config.js', 'answers.txt'}
TEXT_EXT = {'.html', '.js', '.css', '.json', '.txt', '.md', '.svg', '.webmanifest'}


def load_brand(path):
    with open(path, encoding='utf-8') as f:
        brand = json.load(f)
    for key in ('name', 'short_name', 'tagline', 'age_range', 'theme_color'):
        if not brand.get(key):
            sys.exit(f'brand.json: "{key}" is empty')
    return brand


def app_files():
    """Every file the app needs, as listed in index.html and sw.js, plus the audio."""
    idx = read(os.path.join(ROOT, 'index.html'))
    files = set(re.findall(r'(?:src|href)="([^"#:]+)"', idx)) | {'index.html', 'manifest.json', 'sw.js'}
    sw = read(os.path.join(ROOT, 'sw.js'))
    files |= {f for f in re.findall(r"'([^']+\.[a-z0-9]+)'", sw)}
    files = {f.lstrip('./') for f in files if f not in ('./',)}
    for dirpath, _, names in os.walk(os.path.join(ROOT, 'audio')):
        for n in names:
            files.add(os.path.relpath(os.path.join(dirpath, n), ROOT).replace(os.sep, '/'))
    return sorted(f for f in files if f not in LEFT_OUT and not f.startswith('answers/'))


def thing_files():
    idx = read(os.path.join(ROOT, 'index.html'))
    return re.findall(r'<script src="(js/things/[^"]+\.js)"></script>', idx)


def thing_info(files):
    out = subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'thing_info.js'),
                                   *[os.path.join(ROOT, f) for f in files]])
    return json.loads(out)


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)


def rename(text, brand):
    text = text.replace('Peek Inside!', brand['name']).replace('Peek Inside', brand['name'])
    return text


def patch_index(text, brand):
    text = re.sub(r'\s*<script src="js/(ask|config)\.js"></script>', '', text)
    text = re.sub(r'(<meta name="theme-color" content=")[^"]*', r'\g<1>' + brand['theme_color'], text)
    text = re.sub(r'(<meta name="apple-mobile-web-app-title" content=")[^"]*',
                  r'\g<1>' + html.escape(brand['short_name']), text)
    text = re.sub(r'<title>[^<]*</title>', f"<title>{html.escape(brand['name'])}</title>", text)
    return text


SW_FETCH = """e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  })"""
SW_FETCH_PAID = """e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }
    // A paid file the server refused (e.g. cookie lost): keep using the copy bought earlier.
    if (r.status === 403) return caches.match(e.request, { ignoreSearch: true }).then(c => c || r);
    return r;
  })"""


def patch_sw(text, brand, version, paid=()):
    text = re.sub(r"\s*'(js/ask\.js|js/config\.js|answers\.txt)',?", '', text)
    if paid:
        text = re.sub(r"\s*'js/things/(%s)\.js',?" % '|'.join(map(re.escape, paid)), '', text)
        if SW_FETCH not in text:
            sys.exit('sw.js: could not find the fetch handler to patch')
        text = text.replace(SW_FETCH, SW_FETCH_PAID)
    text = re.sub(r"const CACHE = '[^']*'", f"const CACHE = '{slug(brand['name'])}-{version}'", text)
    return text


def patch_manifest(text, brand):
    m = json.loads(text)
    m.update(name=brand['name'], short_name=brand['short_name'],
             theme_color=brand['theme_color'], background_color=brand['theme_color'])
    return json.dumps(m, indent=2, ensure_ascii=False) + '\n'


SOON_TILE = """`<div class="tile soon"><span class="tile-emoji">${c.emoji}</span><span class="tile-name">${esc(c.name)}</span><span class="tile-tag">Coming soon</span><span class="lock">🔒</span></div>`"""
LOCKED_TILE = """`<a class="tile soon" href="unlock.html"><span class="tile-emoji">${c.emoji}</span><span class="tile-name">${esc(c.name)}</span><span class="tile-tag">Tap to unlock</span><span class="lock">🔒</span></a>`"""


def patch_app(text, brand, paid_worlds=()):
    if paid_worlds:
        items = ', '.join(json.dumps({'id': w['id'], 'emoji': w['emoji'], 'name': w['name']}, ensure_ascii=False)
                          for w in paid_worlds)
        coming = f'const COMING = [{items}];'
    elif not brand.get('show_coming_soon'):
        coming = 'const COMING = [];'
    else:
        return text
    text, n = re.subn(r'const COMING = \[.*?\];', lambda m: coming, text, flags=re.S)
    if n != 1:
        sys.exit('js/app.js: could not find the COMING list')
    if paid_worlds:
        if SOON_TILE not in text:
            sys.exit('js/app.js: could not find the "Coming soon" tile to patch')
        text = text.replace(SOON_TILE, LOCKED_TILE)
    return text


# Runs before the world files load: puts a saved key back into the cookie the server checks
# (cookies can be cleared, and home-screen apps on iPad keep their own storage).
KEY_COOKIE = """<script>try { var k = localStorage.getItem('cc_key');
  if (k && document.cookie.indexOf('cc_key=') < 0) document.cookie = 'cc_key=' + encodeURIComponent(k) + '; Max-Age=315360000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
} catch (e) {}</script>
<style>a.tile { text-decoration: none; color: inherit; }</style>
"""


def split_worlds(brand, worlds):
    """(free, paid) world lists. No "free_worlds" in brand.json means everything is free."""
    free_ids = brand.get('free_worlds')
    if not free_ids:
        return worlds, []
    unknown = set(free_ids) - {w['id'] for w in worlds}
    if unknown:
        sys.exit(f'brand.json: free_worlds has unknown ids: {sorted(unknown)}')
    return [w for w in worlds if w['id'] in free_ids], [w for w in worlds if w['id'] not in free_ids]


def wrangler_config(brand, paid):
    routes = ['/api/*']
    for w in paid:
        routes += [f"/app/js/things/{w['id']}.js", f"/app/audio/{w['id']}/*"]
    return json.dumps({
        'name': slug(brand['name']),
        'main': 'worker.js',
        'compatibility_date': '2026-12-01',
        'assets': {'directory': './site', 'binding': 'ASSETS', 'run_worker_first': routes},
        'vars': {'PAYMENT_LINK': brand.get('payment_link_id', ''), 'REVOKED': ','.join(brand.get('revoked_key_ids', []))},
    }, indent=2) + '\n'



def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def personal_words(brand):
    words = list(OLD_NAMES)
    cfg = os.path.join(ROOT, 'js', 'config.js')
    if os.path.exists(cfg):
        c = read(cfg)
        for key in ('PARENT_EMAIL', 'SIGNATURE'):
            m = re.search(key + r":\s*'([^']+)'", c)
            if m:
                words.append(m.group(1))
                if '@' in m.group(1):
                    words.append(m.group(1).split('@')[0])
    priv = os.path.join(ROOT, 'product', 'private-words.txt')
    if os.path.exists(priv):
        words += [w.strip() for w in read(priv).splitlines() if w.strip() and not w.startswith('#')]
    return [w for w in words if w.lower() not in brand['name'].lower()]


def check_clean(site, words):
    problems = []
    for dirpath, _, names in os.walk(site):
        for n in names:
            p = os.path.join(dirpath, n)
            if os.path.splitext(n)[1] not in TEXT_EXT:
                continue
            text = read(p).lower()
            for w in words:
                if w.lower() in text:
                    problems.append(f'{os.path.relpath(p, site)}: contains "{w}"')
    return problems


def build(out, brand_path):
    brand = load_brand(brand_path)
    site = os.path.join(out, 'site')
    app = os.path.join(site, 'app')
    if os.path.exists(out):
        shutil.rmtree(out)
    files = app_files()
    worlds = thing_info(thing_files())
    free, paid = split_worlds(brand, worlds)
    paid_ids = [w['id'] for w in paid]
    digest = hashlib.sha1(json.dumps(brand, sort_keys=True).encode())
    for f in files:  # the cache name changes only when a file or the brand changes
        if not os.path.exists(os.path.join(ROOT, f)):
            sys.exit(f'missing file listed by the app: {f}')
        with open(os.path.join(ROOT, f), 'rb') as fh:
            digest.update(f.encode() + fh.read())
    version = digest.hexdigest()[:8]
    for f in files:
        src, dst = os.path.join(ROOT, f), os.path.join(app, f)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if os.path.splitext(f)[1] in TEXT_EXT:
            text = rename(read(src), brand)
            if f == 'index.html':
                text = patch_index(text, brand)
                if paid:
                    text = text.replace('<script src="js/iso.js">', KEY_COOKIE + '<script src="js/iso.js">', 1)
            elif f == 'sw.js':
                text = patch_sw(text, brand, version, paid_ids)
            elif f == 'manifest.json':
                text = patch_manifest(text, brand)
            elif f == 'js/app.js':
                text = patch_app(text, brand, paid)
            write(dst, text)
        else:
            shutil.copyfile(src, dst)

    sys.path.insert(0, os.path.join(ROOT, 'product'))
    import pages
    write(os.path.join(site, 'index.html'), pages.landing(brand, worlds, paid_ids))
    write(os.path.join(site, 'privacy.html'), pages.privacy(brand))
    shutil.copyfile(os.path.join(ROOT, 'icons', 'icon-192.png'), os.path.join(site, 'icon.png'))
    write(os.path.join(out, 'store-copy.md'), pages.store_copy(brand, worlds, paid_ids))
    if paid:
        write(os.path.join(app, 'unlock.html'), pages.unlock(brand, free, paid))
        shutil.copyfile(os.path.join(ROOT, 'product', 'worker', 'worker.js'), os.path.join(out, 'worker.js'))
        write(os.path.join(out, 'wrangler.jsonc'), wrangler_config(brand, paid))

    problems = check_clean(out, personal_words(brand))
    if problems:
        sys.exit('Personal text left in the product build:\n  ' + '\n  '.join(sorted(set(problems))))
    n_parts = sum(len(w['parts']) for w in worlds)
    print(f"Built {brand['name']}: {len(worlds)} worlds ({len(free)} free), {n_parts} parts -> {os.path.relpath(out, os.getcwd())}")
    return brand, worlds


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--out', default=os.path.join(ROOT, 'build', 'product'))
    ap.add_argument('--brand', default=os.path.join(ROOT, 'product', 'brand.json'))
    a = ap.parse_args()
    build(os.path.abspath(a.out), a.brand)


if __name__ == '__main__':
    main()
