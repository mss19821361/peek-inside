"""Licence keys for the paid unlock (same format as product/worker/worker.js).

    python3 tools/license.py new-secret                # a LICENSE_SECRET for the Worker
    python3 tools/license.py key cs_live_...           # the key for a Stripe Checkout Session
    python3 tools/license.py check ABCD-EFGH-...       # is this key genuine?
    python3 tools/license.py id ABCD-EFGH-...          # its id, to put in REVOKED after a refund

key and check read the secret from the LICENSE_SECRET environment variable.
Use `key` when a buyer has lost theirs: find their payment in the Stripe
Dashboard, copy its Checkout Session id (cs_...) and send them the result.
"""
import base64, hashlib, hmac, os, re, secrets, sys


def _hmac(secret, msg):
    return hmac.new(secret.encode(), msg.encode(), hashlib.sha256).digest()


def _b32(raw):
    return base64.b32encode(raw).decode().rstrip('=')


def _group(s):
    return '-'.join(s[i:i + 4] for i in range(0, len(s), 4))


def normalize(key):
    s = re.sub(r'[^A-Z0-9]', '', str(key).upper())
    return s.replace('0', 'O').replace('1', 'I').replace('8', 'B')


def key_for_session(secret, session_id):
    kid = _hmac(secret, 'id:' + session_id)[:6]
    mac = _hmac(secret, 'key:' + kid.hex())[:8]
    return _group(_b32(kid + mac))


def key_id(key):
    s = normalize(key)
    if len(s) != 23:
        return None
    try:
        raw = base64.b32decode(s + '=' * (-len(s) % 8))
    except Exception:
        return None
    return raw[:6].hex() if len(raw) == 14 else None


def check_key(secret, key, revoked=''):
    kid = key_id(key)
    if not kid:
        return None
    raw = base64.b32decode(normalize(key) + '=')
    if not hmac.compare_digest(_hmac(secret, 'key:' + kid)[:8], raw[6:]):
        return None
    if kid in [r.strip().lower() for r in revoked.split(',')]:
        return None
    return kid


def _secret():
    s = os.environ.get('LICENSE_SECRET')
    if not s:
        sys.exit('Set LICENSE_SECRET first (the same value as the Worker secret).')
    return s


def main(argv):
    if len(argv) < 1 or argv[0] not in ('new-secret', 'key', 'check', 'id') or (argv[0] != 'new-secret' and len(argv) < 2):
        sys.exit(__doc__)
    cmd = argv[0]
    if cmd == 'new-secret':
        print(secrets.token_urlsafe(32))
    elif cmd == 'key':
        print(key_for_session(_secret(), argv[1]))
    elif cmd == 'check':
        kid = check_key(_secret(), argv[1], os.environ.get('REVOKED', ''))
        print(f'genuine (id {kid})' if kid else 'NOT a valid key')
        sys.exit(0 if kid else 1)
    elif cmd == 'id':
        kid = key_id(argv[1])
        print(kid or 'not a key'); sys.exit(0 if kid else 1)


if __name__ == '__main__':
    main(sys.argv[1:])
