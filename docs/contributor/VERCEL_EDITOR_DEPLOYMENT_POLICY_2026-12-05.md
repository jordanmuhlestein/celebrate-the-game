# Protected editor: low-noise Vercel deployment policy

Status: **draft, not merged or published**. This directory is deployed by a Vercel project with Root Directory `contributor-pilot`.

## Correct environment map, verified from Vercel December 5, 2026

- **Live founder editor:** `ctg-contributor-pilot` owns custom domain `editor.celebratethegame.org`. Vercel production deployments from `release/ctg-editor-protected-2026-12-04` have succeeded there. **Do not disconnect, delete, rename or change this domain.**
- `ctg-editorial-review` has no `editor.celebratethegame.org` domain attached. It appears to serve protected editor previews and currently attempts failing builds of public `main` (where `contributor-pilot/` does not exist). Confirm no remaining review/test workflows depend on it before any project-level disabling or archival.
- Public `celebrate-the-game` serves `celebratethegame.org` from `main`.

## Editor deployment policy

The new `contributor-pilot/vercel.json` uses Vercel's documented `git.deploymentEnabled` minimatch rules:

```json
{
  "git": {
    "deploymentEnabled": {
      "release/ctg-editor-protected-2026-12-04": true,
      "**": false
    }
  }
}
```

The matching `true` exception permits **automatic publishing after founder-approved merges to the protected editor release branch**. All development, research and test branch pushes are suppressed. The repository-root `vercel.json` in the editor branch separately allows `main` and suppresses other branches for the **public** Vercel project, preventing cross-project previews when editor code changes.

Once GitHub tests pass and the founder asks to inspect a feature, create one **manual Preview deployment** for the desired commit/branch in the Vercel project actually hosting the editor. Check protected access and preview-only environment variables. Avoid using Production and avoid redeploy loops.

## Remaining external Vercel setting (NOT changed by this PR)

Because the redundant `ctg-editorial-review` project is also connected to the same GitHub repository, it may still create a second deployment on the protected release branch. It also has `main` as its production branch, even though `contributor-pilot/` is absent there. Repo branch policies alone cannot repair a missing root directory in a different branch or guarantee elimination of duplicate project deployments.

Before disabling that staging project, verify (a) which hosted preview links reviewers currently use, (b) whether branch-scoped preview OAuth credentials reside only there, (c) the rollback path for the working editor, (d) whether the project is still needed for any unrelated private contributor pilot. **No live project configuration changes or domain moves are authorized in this draft.**

Potential follow-up after explicit founder approval: restrict or disconnect Git auto-deployments on `ctg-editorial-review` after a verified alternate preview path. Keep the active domain-serving `ctg-contributor-pilot` project.

## Test / release checklist

1. `node --test contributor-pilot/scripts/test-vercel-deployment-policy.cjs`.
2. Contributor pilot GitHub Action: lint, TypeScript, application build, founder-only API security, queue tests, and new deployment policy test.
3. Main-site isolation CI must remain green.
4. Inspect GitHub PR diff: no authentication, Supabase migration, email, contributor upload, or photos changed.
5. Ensure no Vercel Preview was automatically generated from the new optimization branch (read Vercel deployment list). Failure to prove this should block approval.
6. After explicit founder approval, merge to the protected editor release branch and confirm the correct editor production project deploys, remains protected, and continues serving `editor.celebratethegame.org`.

References:
- https://vercel.com/docs/project-configuration/git-configuration
- https://vercel.com/docs/git
- https://vercel.com/docs/monorepos

**No production changes performed by preparation of this draft.**
