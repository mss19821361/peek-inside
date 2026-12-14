# Paid unlock: set-up

Two worlds are free (`free_worlds` in `product/brand.json`). The rest are locked until someone buys
the app. The site then runs on **Cloudflare Workers** (free plan is enough) instead of GitHub Pages,
because a static host cannot keep the paid files private.

How it works:

1. The buyer pays on a **Stripe Payment Link** (Stripe Managed Payments is the seller of record).
2. Stripe sends them back to `https://YOUR-SITE/app/unlock.html?session_id=...`.
3. The Worker asks Stripe whether that checkout was paid, and answers with an **unlock key**
   such as `2IV6-ZCT6-KRBA-TKVK-YO37-ERQ`. The page saves it on the device.
4. The Worker serves the paid worlds' files (`js/things/<world>.js`, `audio/<world>/`) only to
   requests that carry a genuine key. Free worlds, the app and the landing page are plain static files.

Keys are signed (HMAC), so there is no database. The same checkout always gives the same key, so
the unlock link keeps working as a backup. A key can be shared between a family's devices. Nothing
stops someone posting it online. If that happens, block it with `REVOKED` (below).

## One-time set-up

1. **Stripe** (Dashboard, live mode once you are ready, test mode first):
   - Create the product with a one-time price, and turn on Managed Payments for it.
   - Create a **Payment Link** for it. Under *After the payment*, choose *Don't show confirmation page*
     and redirect to `https://YOUR-SITE/app/unlock.html?session_id={CHECKOUT_SESSION_ID}`.
   - Create a **restricted key** with only *Checkout Sessions: Read*.
2. **brand.json**: set `buy_url` (the Payment Link URL), `payment_link_id` (`plink_...`, so only
   this product unlocks), `price` (e.g. `"€6.99"`), `contact_email` and `seller_name`.
3. **Cloudflare**: make a free account, then in this repo:
   ```
   python3 tools/build_product.py
   cd build/product
   npx wrangler login
   npx wrangler deploy
   python3 ../../tools/license.py new-secret          # copy the output
   npx wrangler secret put LICENSE_SECRET              # paste it
   npx wrangler secret put STRIPE_SECRET_KEY           # paste the restricted key (rk_live_...)
   ```
   Keep the `LICENSE_SECRET` somewhere safe (a password manager). If it changes, every key stops working.
   Then add your own domain in the Cloudflare dashboard (Workers → your worker → Domains).

After that, every update is just `python3 tools/build_product.py && cd build/product && npx wrangler deploy`.

## Day to day

- **A buyer lost their key**: find the payment in Stripe, copy its Checkout Session id (`cs_live_...`), then
  `LICENSE_SECRET=... python3 tools/license.py key cs_live_...` and email them the key.
- **Refund, or a key posted online**: `python3 tools/license.py id THE-KEY` gives its id (not secret).
  Add it to `revoked_key_ids` in `product/brand.json`, then build and deploy again.
- **Try it locally** without Stripe: see `tests/test_license.py`, or run `npx wrangler dev` in `build/product`
  with a `.dev.vars` file holding `LICENSE_SECRET=...`, `STRIPE_SECRET_KEY=...` and, for a fake Stripe,
  `STRIPE_API=http://127.0.0.1:PORT`.
