# CTG private photo scanner — hosting decision and real-engine verification

**Status:** Preparatory only. No paid infrastructure provisioned. Public photo
uploads stay OFF. Draft PR #74 is not authorized for deployment or merge.

## Decision

1. **Now:** continue developing the isolated photo worker and child-safety
   provider integration on the draft branch; use the optional CI smoke workflow
   to verify ClamAV's actual scanning protocol with **synthetic samples only**.
   Never use production photos, real incident content, or Supabase keys.
2. **First operational trial:** favor a dedicated US-region **DigitalOcean Basic
   Droplet** as a simple, predictable infrastructure baseline, subject to
   current price and legal review. Their listed 2 vCPU / 4 GiB option is
   **$24/month**, and the 4 vCPU / 8 GiB option is **$48/month**.
   These are compute charges only, not a firm service quote.
3. ClamAV's official Docker guidance recommends **4 GiB for the scanner itself**
   (minimum 3 GiB) because definition reloads briefly increase RAM usage.
   The 4 GiB machine might be adequate for a carefully measured scanner-only
   test, but may NOT be reliable for a combined private Node worker, clamd,
   updates and monitoring. Budget for 8 GiB or separate services if measured
   headroom requires it; never suppress OOM/timeout warnings.
4. Fly.io is a viable alternative with configurable RAM and private machines,
   but regional machine sizes, additional RAM, volumes and egress change the
   effective cost. Compare a **real** 4–8 GiB quote before purchase.
5. The founder **prefers inexpensive, sustainable choices**, but has explicitly
   authorized considering reasonable paid services when they advance CTG.
   Seek approval before new charges or subscriptions.

Sources (checked December 2026):
- [ClamAV Docker memory and socket requirements](https://docs.clamav.net/manual/Installing/Docker.html)
- [DigitalOcean Droplet pricing](https://www.digitalocean.com/pricing/droplets)
- [Fly.io machine pricing](https://fly.io/pricing/)

## Architecture constraints for an eventual operator

- A private worker, not the public Vercel application, must own service credentials
  for the contributor-only Supabase project `wkgyajmdxygnbfwxdgrz`.
- Separate trusted worker and ClamAV processes, connected by **a Unix-domain
  socket on the same isolated host**, using `createIsolatedClamdScanner`.
  There must be NO publicly accessible clamd TCP port or HTTP scan API.
- Do not allow a single arbitrary website request to invoke clamd. Intake
  requires rate limiting, separate immutable license records, quarantined object
  storage, capped scan attempts, timely quarantine on failed scans, and legal
  review before any public signed upload capability is activated.
- Production ClamAV needs fresh, regularly monitored signature definitions,
  resource limits, OS/kernel and container patching, private storage access,
  secret rotation, and crash/retry recovery.
- Pin and verify image digests for any real deployment; `stable` in the
  disposable smoke test is NOT a supply-chain-approved production pin.
- Require qualified specialized child-safety scanning and known-image
  matching, incident and reporting procedures, rights verification, and
  the atomic database evidence gate. A clean malware result **alone** is
  never sufficient to authorize founder review.
- No logs, diagnostics or alerts should contain original photos, suspicious
  bytes, signed URLs or incident-image thumbnails.
- Release remains gated on real provider approvals, independent end-to-end
  testing, a documented escalation procedure, and founder consent.

## Genuine ClamAV smoke test: intentionally separate from production

Files:
- `infra/photo-scanner/compose.smoke.yml`
- `scripts/probe-clamav-socket.mjs`
- `.github/workflows/photo-clamav-smoke.yml`

The Docker configuration launches an **ephemeral official ClamAV container**
with no published ports and no container networking, alongside a separate,
read-only probe sharing only a local Unix socket. To avoid hitting signature
download endpoints during each disposable CI run, this PROTOCOL smoke test
uses the official image's bundled signature database and temporarily disables
FreshClam. It is **not a test of signature-update freshness**.

The probe generates a PNG completely in memory and tests it as clean, then
constructs the harmless EICAR industry test signature in memory to confirm
ClamAV produces a `FOUND` response. Neither sample is stored or uploaded to
CTG. The smoke workflow intentionally has only `contents: read` permission,
uses no secrets and has a bounded execution time.

To reproduce locally with Docker installed and adequate RAM:

```sh
docker compose -f infra/photo-scanner/compose.smoke.yml up --abort-on-container-exit --exit-code-from probe --pull always
docker compose -f infra/photo-scanner/compose.smoke.yml down -v --remove-orphans
```

**Test caveat:** The existing unit tests use a mock socket to test edge cases.
The actual smoke workflow must pass with the **official container** before
we claim genuine engine verification. This is still NOT a live production
worker, deployment, or complete image-screening system.


## Verified real-engine smoke-test result (December 5, 2026)

[GitHub Actions run #47489806326](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/47489806326)
**completed successfully** on commit `74928dbcdd0ed89a0c239bddcfc4bffd9da27364`.
The official `clamav/clamav:stable` container started, the isolated
Node probe returned `PASS` for the generated benign PNG and an
independent `FOUND` for the harmless EICAR antivirus test signature.
Docker containers and their volumes were destroyed by the cleanup job;
the workflow had read-only GitHub permissions and no provider secrets.

This confirms **a genuine ClamAV engine + local socket + synthetic data**
work together in an ephemeral CI environment. It **does not** verify
production signature freshness, the deployment of a persistent worker,
integration with real (approved) child-safety providers, malware
detection efficacy beyond the EICAR test, or legal handling procedures.
**Do not enable uploads or mark operational provider-readiness flags.**
