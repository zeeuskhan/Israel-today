# Editorial log — 11 December 2026

## Research and live trend signals
- Checked Google Trends Israel, past 24 hours. The live snapshot observed on 11 December showed “דובר צה״ל” at 5K+ searches and active, with “יאיר גולן”, “איראן” and “אמיר ברעם” also rising. A separate live trend snapshot connected the IDF spokesperson query to coverage of the scheduled Northern Command drill.
- Cross-checked the drill against the IDF spokesperson statement dated 11 December 2026, The Times of Israel live update, and Haipo’s same-day report.
- Compared the candidate with all existing article slugs and topics in app/articles.ts and app/articles-extra.ts. No existing article covers the Division 91 exercise; the current 11 December batch already covers the government transition, Lapid’s diplomatic calls and Amir Baram’s planned departure, so those were excluded as duplicates.

## Article selected
- `idf-division-91-northern-drill-december-13-2026`
- Category: ביטחון והגנת העורף.
- Covers the scheduled start on 13 December, broad training areas, publicly announced exercise objectives, expected visible activity/noise, and what was and was not stated about civilian guidance.
- Sources: IDF spokesperson statement (11 December 2026); The Times of Israel (11 December 2026); Haipo (11 December 2026).
- No image added because a reusable image licence was not verified.

## Editorial exclusions
- No second article passed both the distinctness and primary-source threshold during this run. Existing 11 December articles already cover the leading political and diplomatic developments; no recycled versions were added.
- No attempt was made to reach 30 by splitting one announcement into multiple stories.

## Build and publication gate
- Candidate is isolated on branch `news/2026-12-11-idf-northern-exercise`.
- Required checks: clean Vercel preview build and the existing GitHub Actions workflow `Validate Israel Today build` on the pull request.
- Production publication is permitted only after both pass and the resulting main deployment is READY; then verify homepage, article URL, sitemap, news sitemap and RSS over HTTP.
