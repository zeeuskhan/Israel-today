# Editorial update — 8 December 2026 (trend-led evening batch)

## Outcome
Added four new Hebrew news articles to `app/articles-extra.ts`. The site imports this collection into the homepage, article routes, metadata and NewsArticle structured data. The homepage sorts articles by publication/update time, so these stories appear in the latest-news feed after deployment.

## Google Trends signals checked
Google Trends Israel, past 24 hours, observed on 8 December 2026:
- רידיפיין מיט — approximately 1K–2K+ searches; active trend. Matched to the Ministry of Health recall notice.
- ג'נסן הואנג — approximately 2K+ searches in a recent snapshot; related to current reporting on Nvidia and Mellanox.
- מלאנוקס — approximately 200+ searches in a recent snapshot.
- Other high-volume searches included ביטוח לאומי, football fixtures and Eurovision 2027; these were not converted into articles without a distinct Israel-news event and sufficient verification.

Google Trends: https://trends.google.co.il/trending?geo=IL
SocialTrends snapshot: https://socialtrends.app/country/IL

## New articles
1. `redefine-meat-recall-beef-mince-plastic-december-7-2026` — Ministry of Health recall notice; exact product, 350g pack, best-before date and barcode; consumer safety instructions.
2. `elbit-150m-tactical-communications-contracts-december-8-2026` — Elbit's approximately $150m five-year tactical communications contracts; customer identity not disclosed.
3. `next-vision-israel-shipyards-new-orders-december-7-2026` — distinct orders: Next Vision $64.2m; AeroNous Solutions (Israel Shipyards subsidiary) NIS 37m initial anti-UAV systems contract.
4. `nvidia-mellanox-china-conditions-us-congress-december-8-2026` — AP-reported congressional scrutiny of confidential Chinese approval conditions in Nvidia's 2020 Mellanox acquisition; allegations and company explanations are attributed, not stated as adjudicated fact.

## Sources and verification
- Ministry of Health recall: https://www.gov.il/he/pages/rcl-07122026
- N12 recall coverage: https://www.mako.co.il/news-tip12/2026_q4/Article-d735e42528052a1026.htm
- Elbit official release: https://www.prnewswire.com/il/news-releases/elbit-systems-awarded-approximately-150-million-in-contracts-to-supply-next-generation-multi-channel-communication-systems-to-an-international-customer-302960176.html
- Globes on Elbit: https://en.globes.co.il/en/article-elbit-wins-150m-international-communications-systems-contract-1001566669
- Globes on Next Vision and Israel Shipyards: https://en.globes.co.il/en/article-new-constricts-for-next-vision-israel-shipyards-1001566543
- Associated Press on Nvidia/Mellanox: https://apnews.com/article/61bd6158b61db4a93d3865bf7333578f
- Globes on Nvidia/Mellanox: https://en.globes.co.il/en/article-to-buy-mellanox-nvidia-made-covert-china-deal-report-1001566652

## Editorial exclusions
- No duplicate update was written for the existing winter-storm/flooding coverage.
- No second post-quantum encryption article was written because the topic already appears in the archive.
- No extra article was produced for sports, entertainment, generic salary, or Eurovision search terms without a separate sufficiently verified news event.
- No story count padding: four articles passed the distinctness and sourcing threshold.

## SEO and publication notes
The existing article schema provides Hebrew title, description, keywords, timestamps, canonical metadata, Open Graph and NewsArticle JSON-LD. Article pages also generate related-article links based on shared keywords/category; homepage includes the newest items. No image was added because no reusable image licence was independently verified for these four stories.

## Backlink work
No third-party backlinks were created. Backlinks require placement on independently controlled external websites; adding outbound source links on Israel Today is not an inbound backlink. The appropriate next step is legitimate outreach to publishers, Israeli business/technology associations, relevant professional newsletters and university research pages, offering original data or expert commentary. No paid link schemes, automated comments, link farms or fabricated placements were used.

## Deployment status
Commit was made to main. Production deployment and individual article HTTP responses must be checked before describing these articles as live.
