# CTG photo safety providers — private pilot decision (December 2026)

**Do not enable public photo uploads yet.** This is a provider selection and integration plan, not evidence of approved access or an operational end-to-end screening service.

## Recommended low-cost screening stack

1. **Known abusive imagery**: Apply for the free-to-qualified-entities [Microsoft PhotoDNA Cloud Service](https://www.microsoft.com/en-us/photodna/cloudservice) or a vetted equivalent that includes licensed hash-matching access. This requires organizational approval and operating/reporting procedures. It cannot be simulated by ordinary SHA-256 hashing.
2. **Potentially novel abusive imagery**: Apply for the [OpenAI CSAM Image Classifier](https://developers.openai.com/api/docs/guides/csam-classifier). It is available at no cost **only to approved organizations** and returns `likely-csam` / `likely-csam/gen-ai` classifications. The adapter in `lib/contributions/photo-child-safety.ts` is disabled without an explicit approved-organization configuration and API key. Known CSAM must not be submitted to this classifier.
3. **Malware**: Use an isolated ClamAV scanner (or vetted comparable service) with maintained definitions. The scanner should accept files only from the private quarantine bucket and return `clean` or `blocked`. It must run before any image decoding. ClamAV is not currently installed or hosted; this requires an actual worker and operational maintenance.
4. **Metadata stripping**: The existing pinned Sharp-based decoder transforms cleared JPEG/PNG/WebP into metadata-free private WebP derivatives, subject to size/pixel bounds. The code and generated-fixture tests are in PR #74.
5. **General family-friendly image moderation**: The [OpenAI omni-moderation-latest](https://developers.openai.com/api/docs/guides/moderation) endpoint is free to use; call it only after the qualified child-safety check and safe decode. Block flagged sexual or graphic content and fail closed for provider timeouts.
6. **Founder review**: Only after all checks and specific rights/license records pass may the private editorial dashboard see a 45-second signed URL to a sanitized preview. Approval never automatically publishes a photograph.

## Privacy and operational requirements

- CTG remains noncommercial: the contributor license grants educational/editorial website permission only. No advertising, marketing, merchandise, resale, or social promotion.
- Child safety escalation must be documented and handled by qualified personnel; never deliver suspected CSAM to a normal image preview or general moderation endpoint.
- Use no unqualified scanner mocks in any production route. Test with harmless generated images and provider-approved synthetic samples.
- Keep source originals in private quarantine; consider strict retention/deletion rules, legal holds when required, and no public storage grants.
- Rate limit uploads, block bots, monitor error rates and costs, and keep founder time below one hour weekly.
- Both OpenAI and Microsoft eligibility approvals require **the organization's actual application and acceptance**; do not claim access from having an OpenAI account or ChatGPT subscription.
- There is no application-specific provider credential in GitHub. Configure secrets only inside the trusted worker after qualification.

## Launch sequence

1. Founder authorizes organizational applications for access and chooses provider/hosting with any costs reviewed upfront.
2. Verify accepted terms, data processing/privacy implications, image retention and legal compliance.
3. Deploy malware + specialized detection in isolated worker; connect the existing screening coordinator; prove failure and quarantine paths.
4. Finish secure upload initiation, object hash verification, transactional license archive, signed sanitized-preview retrieval, and editor-only decisions.
5. Complete penetration/abuse testing and approve launch separately.

Official sources:
- https://developers.openai.com/api/docs/guides/csam-guidance
- https://developers.openai.com/api/docs/guides/csam-classifier
- https://developers.openai.com/api/docs/guides/moderation
- https://www.microsoft.com/en-us/photodna/cloudservice
