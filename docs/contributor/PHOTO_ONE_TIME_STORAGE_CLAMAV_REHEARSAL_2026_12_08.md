# CTG photo development: one-time private Storage + ClamAV rehearsal
**December 8, 2026 · $0 infrastructure purchase · NOT executed with a real Storage credential yet**

The already tested real ClamAV engine and fake-object tests now have one
operator-controlled, no-server-purchase integration path.

This is NOT a photo launch. No actual contributor images are accepted, the
founder never sees raw photo content, and ClamAV does not determine whether
an image is lawful. The separate human-first child-safety/incident protocol
remains a hard blocker.

## Security state verified before writing this runbook

On the isolated **Celebrate The Game - Development** Supabase project
`wkgyajmdxygnbfwxdgrz`, the read-only preflight at
`docs/contributor/PHOTO_DEVELOPMENT_STORAGE_PREFLIGHT_READONLY_2026_12_08.sql`
passed all 10 checks. Both buckets are private (quarantine: 10 MiB,
safe-preview: 2 MiB); storage has no anonymous/user RLS policies; no original
or derivative photos or visible founder records are present; the actual
database launch setting remains **controlled, paused**. This does not prove
any work has been reviewed for unlawful content.

## Run locally on a trusted Windows/WSL2 or Linux computer

Prerequisites:

- Docker Engine or Docker Desktop with a working `docker compose` command
  in Linux or Windows Subsystem for Linux (WSL2). Docker Desktop licensing
  depends on the user's usage and organization; verify applicable terms.
- Enough free RAM to load ClamAV's full signature database (often 3–4 GiB
  for the daemon alone, plus operating-system and container overhead).
- A checked-out copy of the **draft photo branch**
  `work/photo-contributions-private-pilot-2026-12-04`, not the current
  public website production branch.
- The **development project's** Supabase service-role key. Verify the
  project identifier is `wkgyajmdxygnbfwxdgrz`. **Never use** the
  production Supabase project `uvyojkqnuaxxellhomsp`, and never paste a
  key into ChatGPT, GitHub, or a shell command argument.

From the repo root in a local Linux/WSL terminal:

```bash
bash scripts/run-photo-dev-storage-smoke.sh
```

The script asks for the key in a **hidden terminal prompt**. It creates
`/.private/photo-smoke-dev-key.txt` relative to the repo on the local disk,
with owner-only permissions, and **removes it on exit**. `/.private/` is
ignored by Git; the Dockerfile also uses a strict allowlist, so the key can
never be included in the built image. The key is not passed as a command-line
argument or plain environment variable: Docker mounts it in just the
temporary Storage-probe container at `/run/secrets/ctg_dev_key`. Only that
probe can access the development Supabase service.

The script then:

1. Starts the one-shot ClamAV **signature updater** with controlled network
   access. It cannot access Storage or the secret.
2. Starts a **network-isolated** real ClamAV daemon with current signatures.
3. Starts a temporary Node probe with outbound HTTPS to the **development**
   Supabase project; reads the key from the one-container Docker secret mount.
4. Verifies that the **real development DB launch setting** is controlled and
   paused, not merely that local env flags claim it's paused.
5. Verifies the quarantine bucket is private and permits only approved
   image types/sizes.
6. Generates a harmless **16×16 PNG in memory**, with no visitor content.
7. Uploads it under random UUID paths into private quarantine; downloads it,
   compares SHA-256 bytes and has CTG's real ClamAV adapter scan the returned
   bytes with the offline daemon.
8. Removes exactly that generated object and verifies the download fails,
   including after scan/upload failures. If deletion is not verifiable, the
   script fails, **prints only the generated object's private path** for
   manual cleanup, and never claims success.
9. Stops the temporary containers and removes the local key file on exit.
   It retains only the local ClamAV signature-cache Docker volume to avoid
   unnecessary re-downloads; no submitted photograph is held in the volume.

**Expected successful result:** the terminal confirms private upload/readback,
a clean genuine ClamAV verdict and verified object deletion. No photograph
will appear in the founder queue and no image is published.

**Failure:** do not enable upload or photo-review flags. The runner fails
closed. If it reports that removal could not be verified, use only the named
synthetic private path in the dev project to manually inspect and clean
any remaining test object; never erase unrelated quarantined evidence.

## What is not authorized by this test

- No production database or Vercel environment changes
- No public upload UI, founder access to raw images, or public posting
- No real contributor photo tests, no paid hosting provisioned
- No claim that a virus-free image is lawful or safe to display
- No release of PR #74 or PR #93 until separate human safety processes,
  incident preservation/reporting, rights/retraction support, and operational
  worker hosting are ready

## Code and verification

- `infra/photo-scanner/Dockerfile.storage-probe`: no secrets in image
- `infra/photo-scanner/Dockerfile.storage-probe.dockerignore`: allowlist
  excludes any local files or real images
- `infra/photo-scanner/compose.storage-smoke.yml`: ephemeral client with
  Docker secret, shares only ClamAV's local Unix socket
- `scripts/run-photo-dev-storage-smoke.sh`: interactive one-time command
- `scripts/photo-dev-storage-smoke.cjs`: existing generated-PNG scan and
  cleanup algorithm, extended with true DB paused-state read and secret mount
- `scripts/test-photo-dev-storage-smoke.cjs`: negative-case test coverage
- `scripts/test-photo-storage-runner-guardrails.cjs`: static security
  assertions on Docker/service flags and secret isolation
- `docs/contributor/PHOTO_DEVELOPMENT_STORAGE_PREFLIGHT_READONLY_2026_12_08.sql`:
  10 read-only DB privacy checks

**Current evidence:** real ClamAV integration previously passed in GitHub
[run #48108831545](https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/48108831545).
The combined private Supabase + real ClamAV rehearsal is **prepared but has
not yet been run** with an authorized development key/host. GitHub unit
tests cannot substitute for the credentialed integration run.
