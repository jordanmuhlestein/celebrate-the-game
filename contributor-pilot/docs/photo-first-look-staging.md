# Manual photo first look in protected staging

Public photo intake stays paused. This draft extends editor PR #93 and uses the private-upload and malware-receipt contracts in PRs #74 and #117. It treats 18 U.S.C. § 2258A as the operating standard for planning. Use generated images and simulated reports in staging.

## Rehearsal

Run the SQL migration and the SQL test together in a single transaction on development project `wkgyajmdxygnbfwxdgrz`, with `ROLLBACK` in place of the migration's final `COMMIT`. Run `node --test scripts/test-photo-first-look.cjs` in the editor package for the generated-WebP route rehearsal.

The hosted pass needs the protected editor revision and a trusted fixture runner. With public intake paused, the runner should establish the synthetic private original, stored receipt, v3 permission and genuine development malware receipt, then write a bounded re-encoded WebP and its SHA-256 to the private preview bucket and register it in the first-look queue. The dashboard serves registered previews only after its own digest and eligibility checks. Run the hosted checks against a disposable staging dataset, remove fixture objects through the Storage API after closing the exercise, and verify the paused state and final counts.

Use an ordinary Google account and the founder account. Confirm that only the founder can open a first-look preview. Exercise clear, reject and hold, then load the ordinary editorial queue and confirm only the cleared fixture is present. Hold the cleared fixture as a late escalation and verify it disappears there too. Record a `TEST-` confirmation on a held fixture and verify an unheld photo cannot receive one. Verify withdrawal and cleanup respect the hold and check recovery after a failed report attempt. Use the simulated confirmation form for the rehearsal.

## Reporting procedure for a future approved pilot

1. Place a safety hold immediately. Record the submission reference, discovery time and facts already observed. Preserve the material in restricted storage and keep routine cleanup from touching it.
2. Use NCMEC's provider CyberTipline channel as soon as reasonably possible for an apparent covered offense. Supply CTG's provider contact details and the relevant facts already available through the authorized channel. Avoid extra viewing or copying.
3. Record the receipt and report submission time. Under the provider standard, protect reported contents and reasonably accessible contextual records for one year after submission. Use CTG's approved access controls and preservation procedure throughout.
4. Before opening intake, confirm the provider reporting route, fallback for a failed submission, who can place and manage holds, backup coverage and evidence handling with counsel. Register with NCMEC through espteam@ncmec.org. Case evidence belongs in the authorized channel.

Sources: [NCMEC provider reporting](https://www.missingkids.org/theissues/sexualabuseimagery), [CyberTipline](https://report.cybertip.org/), [18 U.S.C. § 2258A](https://uscode.house.gov/us/usc/t18/s2258A/).

The staging draft exposes a simulated report receipt and requires a registered derivative. Build the isolated producer for real submissions, restricted live case records, retention and cleanup enforcement, and monitored incident coverage separately before approving public intake.
