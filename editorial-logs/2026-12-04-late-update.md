# Editorial run — 4 December 2026 (late update)

## Result
- Two additional original Hebrew articles added to `app/articles.ts` on `main`.
- Existing articles preserved. Duplicate slug/title checks were run against the current 257-article dataset.
- Total additions in this late run: 2 (not 30; only two candidates met the distinctness and verification bar).

## Live signals checked
- Google Trends Israel, past 24 hours, checked 4 Dec 2026. The visible chart included Hanukkah-related searches, weather, AI, quantum-computing and other entertainment/sports queries. These are signals of attention, not proof of newsworthiness.
- Trend archive recorded public discussion of the political negotiations, a radar survivor-detection technology story, and Anduril; political coalition and Anduril stories were not republished because the site already had multiple same-topic articles.
- Sources: https://trends.google.co.il/trending?geo=IL ; https://socialtrends.app/country/IL ; https://www.trendarchive.org/archive.php?date=2026-12-04&geo=IL

## Added articles
1. `f5-zenity-israel-ai-agent-security-acquisition-900-million-december-4-2026`
   - F5 agreed to acquire Israeli AI-security startup Zenity in a deal potentially exceeding $900m.
   - Source: Calcalist CTech, 4 Dec 2026: https://www.calcalistech.com/ctechnews/article/hyu3iwf8i
   - Deal remains subject to regulatory approval and customary closing conditions.
2. `israel-high-court-citizenship-entry-law-palestinian-spouses-hearing-december-2026`
   - High Court hearing on the Citizenship and Entry into Israel Law, focused on application questions and individual circumstances rather than a final ruling on the law as a whole.
   - Sources: The Times of Israel, 3 Dec 2026: https://www.timesofisrael.com/liveblog_entry/high-court-hears-challenge-to-law-barring-citizenship-for-palestinian-spouses-of-israelis/ ; Adalah, 1 Dec 2026: https://www.adalah.org/en/content/view/11758
   - No final judgment was reported in the cited hearing coverage.

## Deliberately not republished
- Eisenkot/Bennett coalition developments: multiple existing site articles already cover this fast-moving story.
- Hanukkah travel-security warning: already covered on the site.
- Anduril Tel Aviv office: already added in the earlier Dec 4 batch.
- Radar survivor-detection: trend signal appeared, but no sufficiently reliable detailed source was located during this run.
- F5/Zenity and the High Court hearing were not found in existing article titles/slugs before drafting.

## Publication and technical notes
- Article commit: `60d1f08e7bc372ea9b9e89bcec29f6ef4d8a16aa`.
- Existing renderer supplies canonical metadata, NewsArticle structured data and related-story links. Article schema still has no hero-image field; no unsupported image injection was attempted.
- Vercel production deployment status must be independently checked after the Git push. A GitHub commit alone is not evidence that the live site serves the articles.
