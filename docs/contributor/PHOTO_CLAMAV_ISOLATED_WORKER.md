# CTG photo malware scanner — isolated ClamAV integration

**Status: development-only code on draft PR #74. Public photograph uploads remain disabled.**

## Purpose and architecture

The server-only `lib/contributions/photo-clamav-scanner.ts` provides a
real, fail-closed protocol adapter for [ClamAV clamd](https://docs.clamav.net/manual/Usage/ClamdProtocol.html).
It is **not operational** until an independent, hardened ClamAV daemon is
provisioned, checked and connected to the trusted private photo worker.

- Uses a **Unix domain socket only**. No unauthenticated clamd TCP interface,
  public HTTP endpoint, or outbound internet request is created by this adapter.
- Streams the exact original bytes to `zINSTREAM\0` with 64 KiB
  length-prefixed chunks and a zero-length terminator.
- Restricts input to 10 MiB; applies an absolute 15-second deadline by default;
  accepts only a complete `stream: OK\0` response as clean.
- A `FOUND` reply means blocked. Connection failures, ClamAV `ERROR`,
  oversized/malformed replies, disconnects and timeouts all **fail closed**.
  No unsigned or unscanned image may enter general moderation or the
  founder's editorial dashboard.
- Does not persist input bytes, write to disk, log sensitive image contents,
  create a file URL, or disclose malware signatures in contributor responses.

## Future operating requirements — not yet configured

1. Run a maintained ClamAV daemon in a **dedicated private worker environment**
   with a restrictive Unix socket (example `/run/clamav/clamd.ctl`). The
   sandbox/worker must be separated from the public Next.js request runtime.
2. Restrict access to the socket to the trusted scanning-worker identity.
   Disable externally reachable clamd TCP listeners. Never share clamd's
   socket or the quarantine bucket directly with website visitors.
3. Update signature databases with `freshclam`; monitor database freshness,
   engine health, daemon resource use, and reject processing when unavailable.
   Confirm `StreamMaxLength` covers the 10 MiB CTG upload limit.
4. Put hard CPU, memory, concurrency, task timeout, filesystem and network
   limits around clamd and the scanning worker. An attacker may attempt
   resource exhaustion even with size-limited photographs.
5. Before any integration flag is enabled, verify an **actual** clamd
   `INSTREAM` clean scan and a **benign industry-standard malware test
   signature** response in a completely isolated test environment. Neither
   a mocked test nor an environment variable proves the real engine is ready.
6. Inject `createIsolatedClamdScanner(socketPath)` as the
   `malwareCheck` dependency in the private worker **only after** the
   independent provider gate and all other screening dependencies are
   operational, verified, and legally reviewed.
7. Verify the exact database/storage permissions and the failure state
   transitions. Do not treat the malware verdict alone as child-abuse
   imagery classification or a legally sufficient incident-handling process.

## Costs

ClamAV itself is free/open source, but the dedicated compute worker, memory,
signature updates, secure scheduling and monitoring might incur infrastructure
costs. CTG's founder prefers low-cost solutions, **not a mandatory $0 budget**.
Provide a concrete price and operational plan before starting paid resources.

## Regression tests

`scripts/test-photo-clamav.cjs` runs harmless generated-image tests against
a **simulated local clamd socket**, covering legitimate clean responses,
simulated signature blocks, error responses, malformed/truncated replies,
unavailable sockets, abrupt disconnects, timeouts, unsafe input, and TCP
endpoint rejection. GitHub CI includes all `scripts/test-*.cjs` tests.

**No public uploads, no real scanner deployment, and no production database
changes are authorized by this document.**
