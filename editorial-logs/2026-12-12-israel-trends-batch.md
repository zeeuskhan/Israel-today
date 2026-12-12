# Editorial log — 12 December 2026

## Trend and live-news research
- Checked Google Trends Israel, past 24 hours. Signals included “הפטריוטים” (5K+), “קובי הבר” (2K+), “דובר צה״ל” (10K+), and “איראן” (5K+). A separate live trends snapshot showed “שוק ההון” and the Tel Aviv Stock Exchange as rising searches.
- Cross-checked with reporting and official sources from Reuters, Associated Press, The Times of Israel, The Jerusalem Post, Al-Monitor, Calcalist CTech, OCHA, Bank of Israel, Israel Government Press Office and Knesset documents.
- The trends are used as topic-selection signals, not as proof that an event occurred.

## Articles added (20)
1. Israel's first female finance minister and record female representation in cabinet — Al-Monitor; The Jewish Chronicle.
2. Netanyahu and possible early Likud leadership primaries — The Jerusalem Post; The Times of Israel.
3. Composition of the eight-member Security Cabinet — official Government of Israel / Ministry of Foreign Affairs.
4. Kobi Haber appointed director-general of the Prime Minister's Office — The Times of Israel; The Jerusalem Post.
5. Five ministers resign Knesset seats under the Norwegian Law — The Times of Israel, citing the Knesset Speaker's office.
6. Eliezer Shkedy appointed to lead the conscription-law committee — Ministry of Defense reporting; Knesset coalition document.
7. Education Minister Adi Altschuler and state-Haredi education legislation — TPS.
8. Finance minister's husband's PR firm drops three clients over conflict-of-interest concerns — The Times of Israel.
9. Weekly shekel exchange-rate changes — Bank of Israel representative rates.
10. Tel Aviv Stock Exchange weekly close — Investing.com; Globes.
11. Salesforce acquisition talks concerning Noma Security — Calcalist CTech. Deal not signed.
12. Reported Gaza strikes and ten deaths — Reuters; AFP/Dawn. Claims are attributed to the relevant parties.
13. Syrian government's response to reported Israeli incursions — AFP/The Times of Israel; Anadolu.
14. Defense Minister Lieberman's statement on annexation and security zones — Naharnet; Anadolu.
15. Administrative detention policy for Jewish suspects accused of settler violence — The Times of Israel; AFP/Dawn.
16. OCHA West Bank humanitarian report, including settler-violence and olive-harvest figures — OCHA primary report.
17. Trump's invitation to Prime Minister Eisenkot and US-Israel relations — Associated Press; Reuters.
18. Reported US condition linking the Saudi civilian nuclear deal to normalization with Israel — The Times of Israel, citing WSJ; Saudi response not reported.
19. Ben-Gvir's police grants and pay incentives — The Jerusalem Post.
20. Regional responses to the new Israeli government — Anadolu, Al-Monitor and Al Jazeera.

## Duplicate and quality checks
- Compared new slugs with all existing slugs in app/articles.ts and app/articles-extra.ts on main. No slug conflicts found.
- Excluded topics already covered in existing articles, including the recent Lapid diplomatic-call roundup, the IDF Division 91 drill, Mount Hermon snowfall and the earlier Hanukkah archaeology story.
- Articles are separate developments; closely related cabinet and settler-policy items are distinguished by their separate official acts or source events.
- No image added because a reusable image licence could not be verified for the selected reports.
- No new Article schema or route code was introduced. Existing page metadata, NewsArticle JSON-LD, canonical, Hebrew/RTL rendering, sitemap, news sitemap and RSS generation remain in place.

## Build and production gate
- Candidate branch: `news/2026-12-12-israel-trends-batch`.
- Required: verify flat Article[] syntax and required fields; GitHub Actions workflow `Validate Israel Today build` must succeed for the exact PR commit; Vercel preview must reach READY.
- Only after those checks pass may the candidate be merged to main. Then verify the matching production deployment and live homepage, all new article URLs, sitemap, news sitemap and RSS over HTTP.
