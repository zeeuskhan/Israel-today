import HorizontalAd from "../../components/horizontal-ad";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, getArticle } from "../../articles";
import { extraArticles } from "../../articles-extra";
import { evergreenArticles } from "../../articles-evergreen";
const allArticles = [...articles, ...extraArticles, ...evergreenArticles];
const getAnyArticle = (slug: string) => getArticle(slug) ?? extraArticles.find((article) => article.slug === slug) ?? evergreenArticles.find((article) => article.slug === slug);
import { categoryPath } from "../../category-utils";
import { notFound } from "next/navigation";
import ArticleActions from "../../components/article-actions";

const baseUrl = "https://todayisrael.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return allArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getAnyArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      locale: article.language === "en" ? "en_US" : "he_IL",
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      url: `${baseUrl}/articles/${article.slug}`,
      siteName: "Israel Today"
    },
    twitter: { card: "summary", title: article.title, description: article.description }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getAnyArticle(slug);
  if (!article) notFound();
  const isEnglish = article.language === "en";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": article.contentType === "news" || !article.contentType ? "NewsArticle" : "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: article.language === "en" ? "en-US" : "he-IL",
    articleSection: article.category,
    keywords: article.keywords.join(", "),
    author: { "@type": "Organization", name: "מערכת Israel Today", url: baseUrl + "/authors/editorial-team" },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "Israel Today",
      url: baseUrl,
      areaServed: { "@type": "Country", name: "Israel" },
      inLanguage: article.language === "en" ? "en-US" : "he-IL"
    },
    articleBody: article.sections.map(section => section.paragraphs.join(" ")).join(" "),
    wordCount: article.sections.reduce((total, section) => total + section.paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length, 0),
    isAccessibleForFree: true,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${baseUrl}/articles/${article.slug}` }
  };
  // Rank related stories by shared keywords first, then by category and recency.
  const articleKeywords = new Set(article.keywords.map((keyword) => keyword.trim().toLocaleLowerCase("he")));
  const relatedArticles = allArticles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      const sharedKeywords = candidate.keywords.filter((keyword) =>
        articleKeywords.has(keyword.trim().toLocaleLowerCase("he"))
      ).length;
      const sameCategory = candidate.category === article.category ? 2 : 0;
      return { article: candidate, score: sharedKeywords * 3 + sameCategory };
    })
    .sort((a, b) =>
      b.score - a.score ||
      Date.parse(b.article.publishedAt) - Date.parse(a.article.publishedAt)
    )
    .slice(0, 5)
    .map(({ article: related }) => related);

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isEnglish ? "Home" : "ראשי", item: baseUrl },
      { "@type": "ListItem", position: 2, name: article.category, item: `${baseUrl}${categoryPath(article.category)}` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${baseUrl}/articles/${article.slug}` }
    ]
  };

  return (
    <>
      <div className="topline"><div className="container"><span>{isEnglish ? "Israel News • English" : "חדשות ישראל • עברית"}</span><span>Israel Today</span></div></div>
      <header className="masthead"><div className="container">
        <Link href="/" className="brand">Israel <span>Today</span></Link>
        <div className="tagline">{isEnglish ? "Israel news — reporting, context and sources" : "חדשות ישראל — דיווחים, הקשר ומקורות"}</div>
        <nav className="nav" aria-label="ניווט ראשי"><Link href="/">{isEnglish ? "Home" : "ראשי"}</Link><Link href="/#latest">{isEnglish ? "All articles" : "כל הכתבות"}</Link><Link href="/search">{isEnglish ? "Search" : "חיפוש"}</Link><Link href="/guides">{isEnglish ? "Guides" : "מדריכים"}</Link><a className="language-toggle" href={`https://translate.google.com/translate?sl=iw&tl=en&u=${encodeURIComponent(`${baseUrl}/articles/${article.slug}`)}`} hrefLang="en">English (automatic translation)</a></nav>
      </div></header>
      <main className="container">
        <article className="article" itemScope itemType={article.contentType === "news" || !article.contentType ? "https://schema.org/NewsArticle" : "https://schema.org/Article"}>
          <nav className="breadcrumbs" aria-label={isEnglish ? "Breadcrumbs" : "פירורי לחם"}><Link href="/">{isEnglish ? "Home" : "ראשי"}</Link>　/　<Link href={categoryPath(article.category)}>{article.category}</Link></nav>
          <div className="article-category">{article.category}</div>
          <h1 itemProp="headline">{article.title}</h1>
          <p className="article-lead" itemProp="description">{article.intro}</p>
          <div className="article-meta"><time dateTime={article.publishedAt} itemProp="datePublished">{isEnglish ? "Published: " : "פורסם: "}{new Intl.DateTimeFormat(isEnglish ? "en-US" : "he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "long" }).format(new Date(article.publishedAt))}</time>{article.updatedAt ? <span>　•　{isEnglish ? "Updated: " : "עודכן: "}{new Intl.DateTimeFormat(isEnglish ? "en-US" : "he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "long" }).format(new Date(article.updatedAt))}</span> : null}　•　{article.readTime}　•　<Link href="/authors/editorial-team">{isEnglish ? "Israel Today Editorial Team" : "מערכת Israel Today"}</Link></div>
          <ArticleActions />
          <HorizontalAd />
          <div className="article-body">
            {article.sections.map((section, sectionIndex) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => <div key={index}><p>{paragraph}</p>{(index + 1) % 3 === 0 && index < section.paragraphs.length - 1 && <HorizontalAd />}</div>)}
                {sectionIndex % 2 === 1 && sectionIndex < article.sections.length - 1 && <HorizontalAd />}
              </section>
            ))}
          </div>
          <aside className="sources">
            <h2>{isEnglish ? "Sources and Further Reading" : "מקורות וקישורים"}</h2>
            <p>{isEnglish ? "This report draws on the following sources. Consult the original reports for full details and updates:" : "הכתבה מבוססת על המקורות הבאים. מומלץ לעיין בדיווח המקורי לפרטים המלאים ולעדכונים:"}</p>
            <ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}</ul>
          </aside>
          <p className="editorial-note">{article.sourceNote}</p>
          {relatedArticles.length > 0 && (
            <section className="sources" aria-labelledby="related-articles-title">
              <h2 id="related-articles-title">{isEnglish ? "Related Coverage" : "כתבות קשורות והקשר נוסף"}</h2>
              <p>{isEnglish ? "Continue with related coverage and background from Israel Today." : "המשך לקרוא כתבות בעלות מילות מפתח ונושאים משותפים. הקישורים מובילים לעמודים פנימיים באתר."}</p>
              <ul>{relatedArticles.map((related) => (
                <li key={related.slug}><Link href={`/articles/${related.slug}`}>{related.title}</Link></li>
              ))}</ul>
            </section>
          )}
          <nav className="more-link" aria-label="קישורים נוספים">
            <Link href={categoryPath(article.category)}>{isEnglish ? `More in ${article.category}` : `כל כתבות ${article.category}`}</Link>　•　
            <Link href="/search">{isEnglish ? "Search more articles" : "חיפוש כתבות נוספות"}</Link>　•　
            <Link href="/editorial-policy">{isEnglish ? "Editorial and corrections policy" : "מדיניות המקורות והתיקונים"}</Link>　•　
            <Link href="/">{isEnglish ? "← Back to homepage" : "← חזרה לעמוד הראשי"}</Link>
          </nav>
        </article>
      </main>
      <footer className="footer"><div className="container"><div className="brand" style={{color:"white"}}>Israel <span>Today</span></div><p>חדשות מישראל — דיוק, שקיפות וקישורים למקורות.</p><small>© 2026 Israel Today</small></div></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
    </>
  );
}
