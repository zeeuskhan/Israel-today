# Editorial log — 13 December 2026 (Avengers: Doomsday follow-up)

## Assignment
Add further distinct, search-focused Hebrew coverage following the reader's request for more articles similar to the existing Avengers: Doomsday feature.

## Research signals
- Trendomap's public Google-trending archive reports that the query "Marvel Avengers: Doomsday" last trended on 10 December 2026, across four countries, with India showing the largest reported search band (10K+). This is historical trend evidence, not a claim that the query is trending at the time of publication.
- Disney+ official event listing confirms the Los Angeles world-premiere event and names principal cast members.
- ABC News (11 December 2026) independently reports the premiere livestream time as 6 p.m. PT / 9 p.m. ET.
- Reuters (8 December 2026) reports cast comments at the London fan event about the film's darker tone and Robert Downey Jr.'s Doctor Doom portrayal.
- Disney UK Press (7 December 2026) confirms the London fan event, participating cast and exclusive footage preview.
- Disney Movies confirms the U.S. theatrical release date, official synopsis and cast.

## Published candidates
1. `avengers-doomsday-world-premiere-live-disney-plus-israel-time-december-2026`
   - Distinct service/timing guide for Hebrew-speaking readers.
   - Israel time conversion: 04:00 on 15 December 2026, based on the 10-hour December difference from Los Angeles.
   - Clearly distinguishes the red-carpet event livestream from streaming the feature film.
   - Notes regional service availability may vary.
2. `avengers-doomsday-robert-downey-jr-doctor-doom-darker-tone-reuters-december-2026`
   - Distinct reporting-led story about the cast's comments on the film's tone and Downey's Doctor Doom.
   - Attributions retained; actor impressions are not presented as verified plot details.

## Editorial exclusions
- No unsupported claim that the film query is trending live today.
- No unverified claims about additional surprise cameos, plot twists, post-credit scenes, or Indian JioHotstar availability.
- No recycled Dune box-office article; that angle is already covered in the earlier Doomsday feature.
- No image inserted because a separately licensed, reusable asset could not be confirmed.
- Existing flat Article[] export, site-wide Hebrew/RTL handling, metadata generation and structured-data implementation are preserved.

## Build gate
- Candidate branch: `news/avengers-doomsday-followups-dec-13-2026`.
- Require the existing Validate Israel Today build workflow to pass for the exact PR head SHA.
- Require a READY Vercel preview before merge.
- Merge only after candidate CI and preview build pass; then verify the matching production deployment and HTTP responses for homepage, both article URLs, sitemap, news sitemap and RSS.
