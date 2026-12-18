"""Run with:  python3 -m pytest tests/"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import build_product as bp


def run(tmp_path, brand=None):
    out = tmp_path / 'out'
    brand_path = os.path.join(ROOT, 'product', 'brand.json')
    if brand:
        b = json.load(open(brand_path)); b.update(brand)
        brand_path = tmp_path / 'brand.json'; brand_path.write_text(json.dumps(b))
    bp.build(str(out), str(brand_path))
    return out


def test_mailbox_and_personal_files_are_left_out(tmp_path):
    app = run(tmp_path) / 'site' / 'app'
    for f in ('js/ask.js', 'js/config.js', 'answers.txt'):
        assert not (app / f).exists()
    idx = (app / 'index.html').read_text()
    assert 'ask.js' not in idx and 'config.js' not in idx
    sw = (app / 'sw.js').read_text()
    assert 'answers.txt' not in sw and 'ask.js' not in sw


def test_every_file_the_app_loads_is_there(tmp_path):
    app = run(tmp_path) / 'site' / 'app'
    import re
    sw = (app / 'sw.js').read_text()
    for f in re.findall(r"'([^']+\.[a-z0-9]+)'", sw):
        assert (app / f).exists(), f
    for t in bp.thing_info(bp.thing_files()):
        assert len(list((app / 'audio' / t['id']).glob('*.mp3'))) == len(t['parts'])


def test_renamed_and_coming_soon_hidden(tmp_path):
    out = run(tmp_path, {'name': 'Test World', 'short_name': 'TW', 'free_worlds': []})
    app = out / 'site' / 'app'
    assert json.loads((app / 'manifest.json').read_text())['short_name'] == 'TW'
    assert '<title>Test World</title>' in (app / 'index.html').read_text()
    assert 'const COMING = [];' in (app / 'js' / 'app.js').read_text()
    assert 'Test World' in (out / 'site' / 'index.html').read_text()
    assert 'Test World' in (out / 'store-copy.md').read_text()


def test_buy_button_only_when_buy_url_set(tmp_path):
    assert 'btn main" href="app/"' in (run(tmp_path) / 'site' / 'index.html').read_text()
    landing = (run(tmp_path, {'buy_url': 'https://buy.example/x', 'price': '€9'}) / 'site' / 'index.html').read_text()
    assert 'href="https://buy.example/x"' in landing and 'for €9' in landing


def test_leak_check_catches_personal_text(tmp_path):
    site = tmp_path / 'site'; site.mkdir()
    (site / 'a.js').write_text('// Love, Dad')
    assert bp.check_clean(str(tmp_path), ['Love, Dad'])
    assert not bp.check_clean(str(tmp_path), ['Granny'])


def test_paid_worlds_are_locked_and_routed_to_the_worker(tmp_path):
    out = run(tmp_path, {'free_worlds': ['airport', 'volcano']})
    app = out / 'site' / 'app'
    sw = (app / 'sw.js').read_text()
    assert "'js/things/airport.js'" in sw and "'js/things/body.js'" not in sw
    assert 'r.status === 403' in sw
    js = (app / 'js' / 'app.js').read_text()
    assert '"id": "body"' in js and 'href="unlock.html"' in js and '"id": "airport"' not in js
    assert "localStorage.getItem('cc_key')" in (app / 'index.html').read_text()
    assert (app / 'unlock.html').exists() and (out / 'worker.js').exists()
    routes = json.loads((out / 'wrangler.jsonc').read_text())['assets']['run_worker_first']
    assert '/app/js/things/body.js' in routes and '/app/audio/body/*' in routes
    assert not any('airport' in r or 'volcano' in r for r in routes)
    assert 'Free' in (out / 'site' / 'index.html').read_text()


def test_unknown_free_world_is_an_error(tmp_path):
    import pytest
    with pytest.raises(SystemExit):
        run(tmp_path, {'free_worlds': ['castle']})
