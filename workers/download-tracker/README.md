# AZCounter download tracker

Worker name: `azcounter-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and a pull request do not deploy it, and they do not create the KV namespace. `https://azcounter-download-tracker.vibelock.workers.dev/` has no Worker route until an operator deploys (today that URL is HTTP 404, Cloudflare error 1042). Do not describe this tracker as LIVE.

A deploy happens only after an explicit operator OK (Cap-7 ≠ ICANN, paid sat HELD, Remain-OFF).

Expected route after that deploy: `https://azcounter-download-tracker.vibelock.workers.dev/`

`GET /download` and `GET /go` return `public/azcounter-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). The bytes are the archive itself, not a redirect to GitHub. The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version.

The page stamps the everblooming sigil (rose-star brand mark) as a visual mark only.

## Count

KV binding `DOWNLOADS`. Create a new namespace titled `AZCOUNTER_DOWNLOADS` and replace the placeholder id in `wrangler.toml` before deploy. The checked-in id is the all-zero placeholder `00000000000000000000000000000000`. Do not reuse another product's namespace.

Key layout: `azcounter|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` counts a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run `review-challenge` and does not mint a receipt.

## Local

```bash
cd workers/download-tracker
npm install
npx wrangler dev
```

Open the printed local URL. `GET /download` serves the archive from `public/`. `wrangler dev` simulates `DOWNLOADS` and does not need the live namespace id.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

Author: Aziel Eliab. Apache-2.0. Forks always allowed. Public identity is Aziel Eliab only.
