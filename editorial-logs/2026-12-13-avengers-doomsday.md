# Editorial log — 13 December 2026

## Assignment
Publish one timely Hebrew entertainment feature about Marvel Studios' Avengers: Doomsday, following the user's request.

## Research and verification
- Disney Movies official title page: US release date 18 December 2026, synopsis, directors and confirmed cast.
- Disney UK Press (23 November 2026): final trailer and poster; UK theatrical release 16 December 2026.
- ABC News (11 December 2026): release overview, premiere timing, official synopsis and cast.
- GamesRadar (11 December 2026): interview with Anthony and Joe Russo; directors say further surprises and unannounced characters remain. This is not confirmation of any specific unannounced character.
- Entertainment Weekly (10 December 2026): Iman Vellani / Kamala Khan return revealed through the official Marvel Countdown podcast.
- Reuters (10 December 2026): Dunesday box-office matchup and analyst projections.
- ABC News (25 November 2026): National Research Group early domestic opening forecast. Forecast is explicitly distinguished from actual ticket sales or box-office results.

## Editorial decision
- One article selected; no attempt to pad the batch.
- New slug: `avengers-doomsday-russo-brothers-hidden-surprises-kamala-khan-december-2026`.
- Checked existing `app/articles.ts` and `app/articles-extra.ts`; no matching Avengers / Marvel / Doomsday article or slug found.
- Claims about unannounced appearances remain clearly labeled unconfirmed; box-office forecasts are not presented as actual results.
- Hebrew article follows existing Article schema and site-wide Hebrew/RTL defaults.
- No image added because an appropriate reusable image asset and licence could not be independently verified.
- Existing structured data, metadata generation, sitemap, news sitemap, RSS, and content layout were not changed.

## Build and publication gate
- Candidate branch: `news/avengers-doomsday-dec-13-2026`.
- Candidate must pass the existing `Validate Israel Today build` workflow on the exact PR head SHA.
- Vercel preview must reach READY before merge.
- Merge to main only after CI and preview build pass; then verify matching production deployment and live article, homepage, sitemap, news sitemap, and RSS via HTTP.
