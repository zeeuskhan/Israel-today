# Editorial run — 5 December 2026 (additional five articles)

## Result
- Added exactly five new original Hebrew news articles to `app/articles.ts` on `main`.
- Existing archive and both 5 December editorial logs were reviewed before drafting.
- Duplicate slug/title checks passed against the current article source.
- Existing article renderer, Hebrew/RTL layout, metadata, NewsArticle schema and related-coverage logic were preserved.
- No image assets were embedded because suitable reuse licenses were not verified; source photographs were not copied.

## Articles added
1. `nazareth-gun-violence-christmas-businesses-police-response-december-5-2026` — gunfire, arrests and impact on residents and businesses in Nazareth.
2. `mount-hermon-snow-closed-visitors-israel-winter-storm-december-5-2026` — reported snowfall and visitor closure at the upper Mount Hermon site.
3. `un-nuclear-weapons-human-control-ai-risks-israel-boycott-december-2026` — UN treaty conference, human control of nuclear weapons, AI risks and Israel's non-participation.
4. `us-f16-hormuz-crash-pilot-rescued-iran-war-regional-risk-december-2026` — US F-16 crash near the Strait of Hormuz; cause remains under investigation.
5. `huwara-arson-settler-violence-west-bank-detentions-december-5-2026` — arrests after alleged arson/graffiti in Huwara and separate clashes during outpost enforcement.

## Sources reviewed
- Ynet, Nazareth violence: https://www.ynetnews.com/article/sj6u3zgexx
- AP, Nazareth Christian community context: https://apnews.com/article/0d150e4a0bbbe0ef58ebe121b31a42ff
- Ynet, Mount Hermon snowfall and closure: https://www.ynetnews.com/article/g08nltndn
- Israel.com, storm/rainfall summary with attributed meteorological data: https://www.israel.com/news/nitzan-records-175-mm-of-rain-as-storm-brings-snow-to-mount-hermon
- The Times of Israel / AP, UN nuclear weapons and AI conference: https://www.timesofisrael.com/un-conference-urges-nuclear-nations-to-ensure-human-control-of-weapons-warns-of-ai-use/
- AP, F-16 crash and pilot rescue: https://apnews.com/article/f16-pilot-rescued-strait-hormuz-96ed1f4b390d5e3e8be845d7e1181b46
- The Times of Israel, Huwara arrests and outpost enforcement: https://www.timesofisrael.com/3-settlers-detained-hours-after-overnight-arson-and-graffiti-attack-in-west-banks-huwara/
- ynet, Huwara detention extension: https://www.ynetnews.com/article/infd7v90l
- WAFA, Huwara incident: https://english.wafa.ps/Pages/Details/177563

## Editorial safeguards
- Suspects are described as suspects, not as convicted perpetrators.
- The cause of the US F-16 crash is explicitly unresolved.
- Israel's nuclear posture is described as ambiguity; no claim is made that Israel officially confirms a nuclear arsenal.
- Snow and rainfall figures are attributed to their reporting sources and not presented as a final nationwide weather summary.
- The five stories cover distinct subjects; previously published street-medicine, Sharaa/Doha and Guterres articles were not repeated.

## Publication verification
- This commit records the source change only. Production publication requires a successful Vercel deployment and live HTTP checks for the five article URLs.
