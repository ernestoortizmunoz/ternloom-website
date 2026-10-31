# Post-deployment verification

Date: October 31, 2026. The owner reported deployment and Google/Bing setup complete. This report independently verifies public HTTP responses, not authenticated search-console configuration, indexing, ranking or AI citations. No deployment, provider change or form submission was performed by the agent.

All 29 focused checks passed. The [machine-readable evidence](2026-10-31-post-deployment.json) records timestamps, checks and selected public response headers.

- All eight content routes returned 200 with their expected canonical URL, no noindex restrictions and references to both raster favicon formats.
- The sitemap contains exactly those eight canonical routes. Production robots permits crawling and declares `ai-train=no, search=yes, ai-input=yes`; the homepage HTTP Content-Signal agrees.
- The contact iframe uses production context and omits the local-preview notice. This is not another submission or mailbox-delivery test.
- The homepage advertises its LLM guide and Markdown alternate in Link response headers. Both resources returned 200; the Markdown mirror is noindex and the guide links to it.
- ICO/PNG favicons and the Organization logo returned 200. This does not establish which icon a search engine will display.
- HTTPS www and HTTP apex requests redirected permanently to canonical HTTPS with path and query preserved. A nonexistent path returned the real noindex 404.
- Fingerprinted CSS returned the intended immutable one-year cache policy; homepage HTML did not receive immutable caching.

The technical launch follow-up is closed for these surfaces. Remaining operations are search-console monitoring, optional AI citation measurement, qualified-enquiry tracking and the owner's manual retention policy. Additional buyer guides are an optional growth task, not an unfulfilled launch requirement. Search-engine appearance and crawling cannot be guaranteed by this verification.
