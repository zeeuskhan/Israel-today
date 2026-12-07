# Editorial update — 7 December 2026 (additional batch)

Added six original Hebrew articles after checking the existing article archive and the 6 December editorial log. The stories are kept in `app/articles-extra.ts` so the large legacy article archive remains untouched. The homepage, article routes, category pages, search, sitemap, RSS and Google News sitemap now include this batch. Hebrew RTL layout and the existing article template/schema are preserved.

## Published in this batch

1. `israel-nation-state-law-repeal-bills-knesset-december-7-2026` — three private bills seeking repeal of the Nation-State Basic Law were submitted; clearly states that submission is not repeal or approval.
2. `israel-high-tech-funding-exits-17-4-billion-2026-december-7` — Israel Innovation Authority estimate for 2026 capital raising and exits; distinguishes forecast from completed transactions and notes unclosed mega-deals.
3. `idf-soldier-prosecution-at-tuwani-west-bank-december-7-2026` — military prosecution's stated intention to indict an off-duty soldier; presents prosecution claims and defense position separately and does not presume guilt.
4. `schumer-eisenkot-government-us-israel-relations-december-7-2026` — Chuck Schumer's reaction and US Jewish organizational responses; clarifies that no official US government policy change has been announced.
5. `hamas-nafez-sabih-oron-shaul-abduction-idf-december-7-2026` — IDF/Shin Bet claim about Nafez Sabih and Oron Shaul, alongside Palestinian health authority casualty figures reported by Reuters.
6. `israeli-blind-mole-rat-seismic-communication-research-december-7-2026` — recent Current Biology research by Weizmann Institute and Tel Aviv University researchers.

## Trend and news signals

- Google Trends Israel (past 24 hours) showed `חוק הלאום` at 1K+ searches and `היי טק` at 2K+ in the live snapshot; `גדי איזנקוט` was also a major trend but was excluded as the subject was already covered repeatedly in the archive.
- The Nation-State Law item was corroborated against same-day reporting by Walla and The Times of Israel, and the existing Basic Law text on the Knesset website.
- The high-tech article uses the 7 December Reuters report and the same-day Jerusalem Post analysis, with the Innovation Authority annual report as institutional context.
- The at-Tuwani item relies on The Times of Israel's report of the military court hearing; allegations and defense claims are attributed.
- The Schumer item uses The Times of Israel's report of his interview and organizational reactions; no claim of an enacted US policy change.
- The Sabih item uses the IDF's official war diary, The Times of Israel, and Reuters reporting carried by Dawn.
- The mole-rat research is supported by the Current Biology record on PubMed and the Weizmann Institute's research release.

## Quality and limitations

- Six stories added; no attempt to pad the batch to a larger number.
- No unlicensed images added; the existing generic thumbnail treatment remains.
- Dates are in Israel local time. Sources are linked on each article page.
- The current Google Trends snapshot is a point-in-time signal, not evidence of long-term search demand.
- The high-tech 2026 totals are forecasts; the article distinguishes announced deal values from completed exits.
- The Sabih article attributes operational claims to the IDF/Shin Bet and casualty figures to Palestinian health authorities as reported by Reuters.
- GitHub commit and Vercel production status must be verified separately. Live article HTTP responses should be checked after deployment.

Sources:
- https://trends.google.co.il/trending?geo=IL&hl=en-US
- https://www.walla.co.il/news/israel/383964943
- https://www.timesofisrael.com/liveblog_entry/democrats-joint-list-lawmakers-seek-repeal-of-nation-state-law-drawing-likud-rebuke/
- https://main.knesset.gov.il/en/news/pressreleases/pages/pr13978_pg.aspx
- https://www.reuters.com/world/middle-east/israeli-high-tech-firms-expected-raise-174-billion-2026-2026-12-07/
- https://www.jpost.com/business-and-innovation/tech-and-start-ups/article-917379
- https://www.timesofisrael.com/off-duty-soldier-expected-to-be-charged-for-shooting-palestinian-in-west-bank-village/
- https://www.timesofisrael.com/schumer-hails-eisenkot-government-as-real-opportunity-to-reset-strained-us-israel-ties/
- https://www.idf.il/%D7%90%D7%AA%D7%A8-%D7%99%D7%97%D7%99%D7%93%D7%95%D7%AA/%D7%99%D7%95%D7%9E%D7%9F-%D7%94%D7%9E%D7%9C%D7%97%D7%9E%D7%94/%D7%99%D7%95%D7%9E%D7%9F-%D7%94%D7%9E%D7%9C%D7%97%D7%9E%D7%94-%D7%94%D7%9E%D7%AA%D7%A2%D7%93%D7%9B%D7%9F-%D7%9B%D7%9C-%D7%94%D7%A2%D7%93%D7%9B%D7%95%D7%A0%D7%99%D7%9D-%D7%94%D7%AA%D7%99%D7%A2%D7%95%D7%93%D7%99%D7%9D-%D7%9C%D7%95%D7%97%D7%9E%D7%99%D7%9D-%D7%9E%D7%98%D7%95%D7%A1%D7%99%D7%9D-%D7%AA%D7%9E%D7%95%D7%A0%D7%AA-%D7%94%D7%9E%D7%A6%D7%91/
- https://pubmed.ncbi.nlm.nih.gov/43085360/
- https://www.weizmann-usa.org/news-media/news-releases/knock-knock-who-s-there/
