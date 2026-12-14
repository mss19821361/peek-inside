"""Licence keys: the Python tool and the Worker must agree.  python3 -m pytest tests/"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import license as lic

WORKER = os.path.join(ROOT, 'product', 'worker', 'worker.js')


def node(script):
    code = f"import * as w from {json.dumps('file://' + WORKER)};\n" + script
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', code]))


def test_python_and_worker_make_the_same_key():
    sessions = ['cs_test_a1', 'cs_live_' + 'x' * 58]
    js = node(f"console.log(JSON.stringify(await Promise.all({json.dumps(sessions)}.map(s => w.keyForSession('sec', s)))))")
    assert js == [lic.key_for_session('sec', s) for s in sessions]


def test_worker_accepts_python_keys_and_rejects_bad_ones():
    k = lic.key_for_session('sec', 'cs_test_a1')
    sloppy = k.lower().replace('-', ' ')
    tampered = ('B' if k[0] != 'B' else 'C') + k[1:]
    res = node(f"""console.log(JSON.stringify([
      await w.checkKey('sec', {json.dumps(k)}), await w.checkKey('sec', {json.dumps(sloppy)}),
      await w.checkKey('other', {json.dumps(k)}), await w.checkKey('sec', {json.dumps(tampered)}),
      await w.checkKey('sec', {json.dumps(k)}, {json.dumps(lic.key_id(k))}), await w.checkKey('sec', 'junk')]))""")
    kid = lic.key_id(k)
    assert res == [kid, kid, None, None, None, None]
    assert lic.check_key('sec', sloppy) == kid and lic.check_key('sec', tampered) is None
    assert lic.check_key('sec', k, revoked=kid) is None


def test_worker_license_endpoint_checks_the_payment():
    res = node("""
    const sessions = { cs_test_paid: { status: 'complete', payment_status: 'paid', payment_link: 'plink_1' },
                       cs_test_open: { status: 'open', payment_status: 'unpaid' } };
    const fake = async url => { const s = sessions[url.split('/').pop()];
      return new Response(JSON.stringify(s || {}), { status: s ? 200 : 404 }); };
    const env = { LICENSE_SECRET: 'sec', STRIPE_SECRET_KEY: 'sk', PAYMENT_LINK: 'plink_1',
                  ASSETS: { fetch: async () => new Response('paid file') } };
    const get = async (path, cookie) => { const r = await w.handle(new Request('https://x.test' + path,
      { headers: cookie ? { Cookie: cookie } : {} }), env, fake); return [r.status, await r.text()]; };
    const [s1, b1] = await get('/api/license?session_id=cs_test_paid');
    const key = JSON.parse(b1).key;
    console.log(JSON.stringify({ s1, key,
      open: (await get('/api/license?session_id=cs_test_open'))[0],
      missing: (await get('/api/license?session_id=cs_test_zzz'))[0],
      bad: (await get('/api/license?session_id=hack'))[0],
      noCookie: (await get('/app/js/things/body.js'))[0],
      withCookie: await get('/app/js/things/body.js', 'a=1; cc_key=' + encodeURIComponent(key)),
      wrongLink: await (async () => { env.PAYMENT_LINK = 'plink_2'; return (await get('/api/license?session_id=cs_test_paid'))[0]; })() }));
    """)
    assert res['s1'] == 200 and res['key'] == lic.key_for_session('sec', 'cs_test_paid')
    assert (res['open'], res['missing'], res['bad']) == (402, 404, 400)
    assert res['noCookie'] == 403 and res['withCookie'] == [200, 'paid file']
    assert res['wrongLink'] == 403
