# Read-only CTG previews

Fixture builds render a small synthetic school directory, three conferences, two sample experiences, one photo and one rivalry. Clemson, Florida State, Duke and Boston College use the existing profile routes. Their article routes are available when this code is applied to draft PR #15. The data is representative for layout, routing, navigation and feedback states. It does not validate production data, scale, permissions or database schema changes.

## Isolation by build

- Vercel Preview selects the fixture client, including the Vercel fallback for an unspecified environment. Set `CTG_PREVIEW_FIXTURES=1` in Preview as an explicit signal before enabling hosted deployment. The same variable enables an isolated local build.
- The config rejects a fixture build or startup with nonempty Supabase or `POSTGRES_*` or `DATABASE_*` variables. Fixture mode is rejected in Vercel Production.
- Next.js resolves the shared app data import to the offline adapter in fixture builds. The adapter only implements the read operations exercised by the school, conference and experience pages. It throws for unsupported tables and exposes no write, authentication, RPC or network operations.
- The preview feedback route has no form. The submit handler has a mode check, and the offline adapter has no feedback table or insert operation. The deployed version of the app currently has no API routes or server actions for feedback.
- Preview responses restrict fetches, media, fonts and images to the preview origin, with data URIs allowed for images. Forms and frames are blocked. Preview responses also carry `noindex`. Keep Vercel deployment protection enabled.
- Production builds continue to use the original Supabase client and feedback flow.

## Validation

Build with `CTG_PREVIEW_FIXTURES=1` in an environment without database variables. With the server running in the same mode, exercise the directory, a conference, the school profiles, a sample experience and feedback. Check desktop and phone widths. Run `node scripts/check-fixture-build.mjs` after the build to check the emitted browser and server files and configuration. The **Fixture preview isolation** Actions job builds this mode and runs the artifact scan. The **Lint, types, and regression tests** job includes tests of build selection, bad configuration and mutation rejection.

## Hosted rollout after owner approval

1. In Vercel, remove Supabase URL and anonymous key records from **Preview** only, including any branch override if one is added. Preserve both Production records. Add `CTG_PREVIEW_FIXTURES=1` to **Preview** and confirm the preview build gets no integration-supplied database connection variables.
2. Apply the reviewed safety changes to PR #15 without merging to `main`. Keep its current deployment hold until that exact commit passes fixture build and browser checks. Leave automatic previews off for research branches. Enable a protected deployment for the verified implementation commit only and confirm its deployment target.
3. From the hosted build, verify all four article URLs and profile navigation, headers, desktop and phone layouts and browser requests. Confirm that feedback has no form and that the production deployment remains assigned to the live domain.
4. Review the older preview deployments separately. Environment edits affect new deployments only. Older artifacts keep the configuration with which they were built. Restricting or retiring old deployments is a separate decision.

## Repository and cost recommendation

Keep `main` PR-only. Require the GitHub Actions jobs **Lint, types, and regression tests** and **Fixture preview isolation**, require up-to-date PR branches and resolved discussions, and disable force pushes and deletion. Once another trusted reviewer has access, require one approval and dismiss stale approvals. GitHub prevents PR authors from approving their own PRs. Avoid a self-approval workaround for a solo-maintainer repository. Changes to protection require owner approval.

Fixtures use the existing Vercel project and require no additional Supabase resources. They are the best fit for editorial and visual review. An isolated Supabase project is appropriate for tests that need Auth, Storage, database behavior or writable persistence. A separate project may fit within the free-project allowance, subject to account eligibility. Supabase Branching meters compute and other usage. Either option would need synthetic seed data, separate credentials and owner approval before provisioning.

[Vercel environment behavior](https://vercel.com/docs/environment-variables/managing-environment-variables) · [GitHub rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule) · [Supabase project limits](https://supabase.com/docs/guides/platform/billing-faq) · [Supabase branching costs](https://supabase.com/docs/guides/platform/manage-your-usage/branching)
