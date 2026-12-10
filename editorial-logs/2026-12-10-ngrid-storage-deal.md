# Editorial log — 10 December 2026

## Research and trend signals
- Checked Israel Google Trends, past 24 hours. The strongest live signal available at observation time was the rapidly rising Knesset/government-formation topic around Gadi Eisenkot and MK Kamil Abu Rukun. The live reporting still described the confidence vote as pending, so no result was asserted and no duplicate political article was added.
- Reviewed current Israel reporting and the Globes business-news feed.
- Selected one distinct energy-market development that was not already present in the repository: nGrid, Arava Power and Kibbutz Hatzerim's long-term battery-storage and electricity-supply agreements.

## Article added to candidate branch
- `ngrid-hatzerim-arava-power-60mwh-ai-storage-deal-december-9-2026`
- Category: כלכלה ואנרגיה
- Published timestamp in article: 10 December 2026, Israel time.
- Covers the planned >60 MWh facility, 20-year agreements, AI-assisted charge/discharge scheduling, and projected electricity value exceeding NIS 450m. The article explicitly distinguishes projected electricity value from realized revenue or profit.
- Sources: nGrid company announcement; Globes; Bizportal; Funder.
- No image added because a documentary image licence was not verified.

## Editorial exclusions
- No result was published for the Knesset confidence vote because the sources available during research had not yet confirmed the final vote outcome.
- No generic/duplicative politics story was added; the repository already contains several current articles on the coalition negotiations.
- One article passed the distinctness and source threshold. No padding to 30.

## Build and publication gate
- This is a candidate change on branch `news/2026-12-10-ngrid-storage-deal`, not yet production.
- The existing GitHub Actions workflow must pass on the pull request before merge.
- Vercel production must deploy the resulting main commit to READY and the article URL, homepage, sitemap, news sitemap and RSS must be checked before calling this story live.
