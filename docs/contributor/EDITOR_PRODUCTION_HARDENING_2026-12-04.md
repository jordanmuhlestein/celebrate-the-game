# CTG private editor — permanent deployment security and release checklist

Status: **migration blocked pending independent production configuration**. This document does not authorize removing a safety guard, exposing the editor to public navigation, or reusing the school's production database.

## Verified December 4, 2026

- Public URL: `https://editor.celebratethegame.org/admin`
- Dedicated Vercel project: `ctg-contributor-pilot` (`prj_dS6YM0MePVEqQMKjpA5UFU12m6Zw`)
- Working protected deployment: `dpl_CgfYbpn4fcmqNHAN5nNmADxBEkKQ`, git SHA `8359e06b2e7a1b8bf538cfbf3efff256c567bb5d`, Preview source `feature/ctg-contributor-portal-phase2-2026-12-03`
- Permanent domain is Vercel-verified, points to this READY deployment, and DNS configuration reports no mismatch. Original branch alias remains a fallback.
- Vercel SSO protection is set to `all`; Supabase founder authentication is independently enforced server-side in `contributor-pilot/lib/server.ts`.
- Founder previously verified signed-in GET + status-changing POST on permanent hostname; that browser test preceded the latest deployment.
- Vercel Production source currently builds public `main`, where standalone `contributor-pilot/` is absent; recent production deployments fail. Current `assertPilotEnabled` explicitly denies `VERCEL_ENV=production`.
- Contributor-only Supabase project: `wkgyajmdxygnbfwxdgrz`. Main site's content database is NOT a permitted editor target.
- This environment's independent unauthenticated HTTP checks could not complete due to DNS resolution failure from the test runner. **No unauthenticated or unauthorized-account penetration test is claimed.**

## Rules for migration

1. **Keep working hostname and fallback untouched** until a candidate passes all verification gates. Do not point `editor.celebratethegame.org` to a failed `main` build.
2. Create a **dedicated, protected editor release source** rather than treating the public main site as the editor's production branch. Options: dedicated private editor repository with audited source, or a dedicated release branch configured as the Vercel project's Production Branch in project Git settings. Preserve main's school site behavior.
3. In a reviewed PR, update the runtime guard ONLY for this production release. Production must still require explicitly configured editor enablement, exact contributor-only Supabase project URL, server-only service credential, fixed founder UUID allowlist, Google identity, strict trusted origins, and no public photo pipeline. Never disable authentication, never use wildcard redirect URLs, and never place service keys in `NEXT_PUBLIC_*`.
4. Configure production-scoped credentials exclusively on the editor Vercel project, in secure settings; never paste or copy values to GitHub. Require exact Supabase redirect `https://editor.celebratethegame.org/admin`. Check that the original alias remains valid as rollback.
5. Verify build, lint, typecheck and tests at the chosen **editor release source**. Stage a production deployment **without assigning the permanent custom domain** until security verification finishes.
6. Verify authorization from a real browser and separate unprivileged client:
   - Founder Google sign-in and GET `/api/editor` return the private queue.
   - Founder valid POST `/api/editor` records a private decision, and refresh reflects it; does **not** publish any public content.
   - GET `/api/editor` without bearer token is denied (401 if the app endpoint is reachable; Vercel SSO may deny earlier).
   - POST `/api/editor` without bearer token is denied. A cross-origin POST must be denied (403 when it reaches app).
   - A **different** valid Google-authenticated Supabase user who is not on `CTG_CONTRIBUTOR_EDITOR_IDS` receives 403 from editor GET and POST.
   - Direct anonymous and authenticated database roles cannot SELECT private tables or execute service-only editor RPCs.
   - Photo uploads remain off. No secret-bearing headers/body are logged.
7. Verify the current public `/contribute` flow still lands in the separate queue, with no change to CTG's public content DB.
8. Only after all gates pass, assign the permanent domain to the vetted editor release and verify HTTPS, Google redirect, GET, POST, unauthenticated denial, unauthorized denial, and the original fallback. Keep last known good deployment ID for rollback.
9. Record Git SHA, deployment ID, domain assignment, test evidence and fallback in GitHub Issue #64. Close it only when all evidence exists. An SSO redirect by itself is **not** evidence of the application's founder allowlist.

## Current blocker

The available project-edit API does not expose the connected project's Git Production Branch setting, and the existing editor is intentionally configured Preview-only. Never work around this by merely deploying Preview code as Production or weakening `assertPilotEnabled`. A configuration step in Vercel project Git settings (or a new dedicated editor project/repository) and production-specific credential provisioning are required before cutover.

## Rollback

Preserve working deployment `dpl_CgfYbpn4fcmqNHAN5nNmADxBEkKQ` and its Preview source/credentials. If the new release fails, reassign `editor.celebratethegame.org` to the previously tested protected deployment, confirm SSO and OAuth callbacks, and validate the founder queue before resuming normal work. Never redirect private traffic to `celebratethegame.org`.

## Editor-only release branch and fail-closed production gate

A frozen release-source branch, `release/ctg-editor-protected-2026-12-04`, was created at the currently working editor SHA `8359e06b...`. It does not by itself become Vercel Production or inherit branch-scoped Preview secrets.

Draft PR #71 additionally proposes a **fail-closed** production guard. For Vercel Production, `assertPilotEnabled` requires a new editor-only toggle `CTG_EDITOR_PRODUCTION_ENABLED=1`, the exact `CTG_CONTRIBUTOR_EDITOR_ORIGIN=https://editor.celebratethegame.org`, and disabled photo flags, **in addition to** all its existing checks for the dedicated contributor database and pilot enablement. Until the new flag and other credentials exist in a separate editor Production environment, the application continues to deny production access. No production secrets exist on this Vercel project as of the latest inspected environment-variable metadata.

**Do not select the release branch as the Vercel Production Branch yet.** First review and merge the guard change into the editor release source, complete required CI and security tests, set up Production-scoped configuration, and stage a production build without domain promotion. A new release-branch push without these prerequisites would produce a nonworking deployment. The configured permanent domain currently points to the protected old Preview branch, which must stay assigned until the hardened release passes final verification.
