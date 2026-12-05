# CTG Vercel deployment optimization — public application

Status: **draft proposal only**. Do not merge or change live Vercel settings without founder approval.

## Approved operating decisions (December 5, 2026)
- GitHub runs tests on routine development changes; Vercel preview is created when founder review is needed.
- Public website and protected editor remain separate.
- Production publishing requires successful checks, explicit founder approval, and a merge into the intended protected branch.
- Conserve Vercel Hobby deployment capacity; no paid upgrade without approval.

## Actual Vercel topology verified December 5
| Vercel project | Purpose | Public custom domain | Git source |
|---|---|---|---|
| `celebrate-the-game` | Public website | `celebratethegame.org` | `jordanmuhlestein/celebrate-the-game` |
| `ctg-contributor-pilot` | **Active founder editor host** | **`editor.celebratethegame.org`** | same repository |
| `ctg-editorial-review` | Separate editor staging/preview project; assess before retirement | none found | same repository |

**Do not delete `ctg-contributor-pilot`.** It owns the live editor domain. The names make the active project easy to confuse with the staging project.

The public project uses the repository-root Next.js application. The founder editor lives in `contributor-pilot/` on the protected editor release branch, not on `main`.

## Public deployment gate in this PR
```json
{"git":{"deploymentEnabled":{"main":true,"**":false}}}
```

Vercel documents minimatch glob matching; a matching `true` rule takes precedence. Therefore:
- Merges into `main` continue to build and publish the public site automatically.
- Pushes to `feature/**`, `research/**`, `fix/**`, `work/**`, `release/**`, and other unspecified branches no longer create automatic public-site deployments.
- Create a **manual Preview deployment** for a reviewed branch using Vercel -> `celebrate-the-game` -> Deployments -> Create Deployment -> enter full branch or tested commit SHA; confirm the target is *Preview*, never Production.
- Vercel will still allow the usual GitHub tests on PRs independently.
- Existing `/api/cron/editor-digest` configuration is unchanged.

See Vercel official docs:
- https://vercel.com/docs/project-configuration/git-configuration
- https://vercel.com/docs/git

### Verification steps
1. `node --test scripts/test-vercel-deployment-policy.cjs`
2. Run existing GitHub Actions validation on the isolated branch; verify no public-site regressions.
3. Confirm that `feature/ctg-vercel-branch-gates-2026-12-05` does **not** automatically create a Vercel deployment. This outcome is not guaranteed until checked in Vercel.
4. Confirm a separately authorized, manual Preview deployment works on a *future* reviewed feature branch.
5. After explicit approval, merge this PR to `main` and verify the public production deployment remains READY.

## Separate founder editor gate and topology cleanup
Do not use this root configuration as a substitute for the editor project's own `contributor-pilot/vercel.json` deployment gate. The editor branch needs its own proposal, keeping only `release/ctg-editor-protected-2026-12-04` automatic. The current `ctg-editorial-review` staging project still points to this repository and has been attempting invalid `main` builds; consider pausing/disconnecting *that* extra connection **only after verifying no required preview or reviewer workflow depends on it**.

**Known limitation:** A repo-based branch gate is not a per-project switch. Each Vercel project reads configuration from its own root directory and selected source branch; the additional staging project may still require a dedicated Vercel Git-connection change. Avoid `Ignored Build Step` as the principal remedy: those canceled builds can still consume deployment quota.

No Vercel settings, DNS, domain, Supabase data, pricing, cron schedules, or deployment are changed by this draft.
