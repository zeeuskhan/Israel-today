import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";
import { extraArticles } from "./articles-extra";
import { evergreenArticles } from "./articles-evergreen";
import { categoryPath } from "./category-utils";
import Pagination from "./components/pagination";
import { notFound } from "next/navigation";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ page?: string }> }): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);
  return {
    title: page > 1 ? `חדשות ישראל — עמוד ${page}` : "חדשות ישראל היום: פוליטיקה, ביטחון, כלכלה וחברה",
    description: page > 1 ? `כתבות חדשות מישראל, עמוד ${page}, עם קישורים למקורות.` : "חדשות ישראל בעברית: כתבות ועדכונים על פוליטיקה, ביטחון, כלכלה, חברה ויחסי חוץ, עם קישורים למקורות.",
    alternates: { canonical: page > 1 ? `/?page=${page}` : "/" },
    openGraph: {
      type: "website",
      locale: "he_IL",
      siteName: "Israel Today",
      title: "חדשות ישראל היום | Israel Today",
      description: "חדשות ועדכונים מישראל בעברית — פוליטיקה, ביטחון, כלכלה וחברה."
    }
  };
}

const allArticles = [...articles, ...extraArticles, ...evergreenArticles];
const sortedArticles = allArticles.filter((article) => article.contentType !== "evergreen").sort((a, b) => Date.parse(b.updatedAt ?? b.publishedAt) - Date.parse(a.updatedAt ?? a.publishedAt));
const evergreenGuides = [...evergreenArticles].sort((a, b) => a.title.localeCompare(b.title, "he"));
const lead = sortedArticles[0];
const PAGE_SIZE = 12;

export default async function Home({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams;
  const requestedPage = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);
  const totalPages = Math.max(1, Math.ceil(sortedArticles.length / PAGE_SIZE));
  if (requestedPage > totalPages || (params.page !== undefined && !/^[1-9]\d*$/.test(params.page))) notFound();
  const currentPage = requestedPage;
  const pageArticles = sortedArticles.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const categories = [...new Set(allArticles.map((article) => article.category))];
  const categoryCounts = categories.map((category) => ({
    category,
    count: allArticles.filter((article) => article.category === category).length
  }));
  const today = new Intl.DateTimeFormat("he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "full" }).format(new Date());
  const formatDate = (value: string) => new Intl.DateTimeFormat("he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "long" }).format(new Date(value));

  return (
    <>
      <div className="topline"><div className="container"><span>{today}</span><span>חדשות ישראל • עברית</span></div></div>
      <header className="masthead"><div className="container">
        <div className="brandrow">
          <div><Link href="/" className="brand">Israel <span>Today</span></Link><div className="tagline">חדשות ישראל — דיווחים, הקשר ומקורות</div></div>
          <Link href="https://translate.google.com/translate?sl=iw&tl=en&u=https%3A%2F%2Ftodayisrael.vercel.app" className="language-toggle" hrefLang="en">English (automatic translation)</Link>
          <form action="/search" method="get" className="search-form">
            <label className="sr-only" htmlFor="home-search">חיפוש כתבות</label>
            <input id="home-search" name="q" type="search" placeholder="חיפוש חדשות וכתבות..." maxLength={100}/>
            <button type="submit">חיפוש</button>
          </form>
        </div>
        <nav className="nav" aria-label="ניווט ראשי"><Link href="/">ראשי</Link><Link href="/#latest">כל החדשות</Link><Link href="/search">חיפוש</Link><Link href="/salary-tax-toolkit">מחשבון שכר ומסים</Link><Link href="/guides">מדריכים שימושיים</Link>{categories.map(category=><Link href={categoryPath(category)} key={category}>{category}</Link>)}</nav>
      </div></header>
      <div className="breaking"><div className="container"><strong>העדכונים האחרונים</strong><span>הכתבות האחרונות מישראל — עם ייחוס למקורות וקישור לפרסום המקורי.</span></div></div>
      <main className="container" id="top">
        <section className="news-mast">
          <div className="lead-story">
            <span className="category">{lead.category} • כתבה מרכזית</span>
            <h1><Link href={`/articles/${lead.slug}`}>{lead.title}</Link></h1>
            <p>{lead.description}</p>
            <div className="meta">פורסם: {formatDate(lead.publishedAt)} • {lead.readTime} • <Link href="/authors/editorial-team">מערכת Israel Today</Link></div>
            <Link className="read-more" href={`/articles/${lead.slug}`}>לכתבה המלאה ←</Link>
          </div>
          <aside className="latest-panel" aria-labelledby="latest-headline">
            <h2 id="latest-headline">הכתבות האחרונות</h2>
            {sortedArticles.slice(1, 5).map((article)=><div className="latest-item" key={article.slug}>
              <span className="category">{article.category}</span>
              <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
              <span className="meta">{formatDate(article.publishedAt)}</span>
            </div>)}
          </aside>
        </section>

        <section className="category-directory" aria-labelledby="category-title">
          <div className="section-head"><h2 id="category-title">קטגוריות חדשות</h2></div>
          <div className="category-pills">{categoryCounts.map(({category,count})=><Link href={categoryPath(category)} key={category}>{category}<span>{count}</span></Link>)}</div>
        </section>

        <div className="section-head" id="latest"><h2>כל החדשות מישראל</h2><span className="meta">{sortedArticles.length} כתבות</span></div>
        <section className="news-grid" aria-label="רשימת כתבות">
          {pageArticles.map((article)=><article className="news-card" key={article.slug}>
            <div className="thumb" aria-hidden="true"><span>{article.category}</span></div>
            <div className="news-card-body">
              <span className="category"><Link href={categoryPath(article.category)}>{article.category}</Link></span>
              <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
              <p>{article.description}</p>
              <div className="meta">{formatDate(article.publishedAt)}　•　{article.readTime}</div>
              <Link className="read-more" href={`/articles/${article.slug}`}>לקריאת הכתבה ←</Link>
            </div>
          </article>)}
        </section>
        <Pagination currentPage={currentPage} totalPages={totalPages} hrefForPage={(page) => page === 1 ? "/#latest" : `/?page=${page}#latest`}/>
        <section className="category-section" aria-labelledby="evergreen-guides-title" id="guides">
          <div className="section-head"><h2 id="evergreen-guides-title">מדריכים שימושיים לחיים בישראל</h2><Link href="/guides">לכל המדריכים ←</Link></div>
          <div className="category-links">{evergreenGuides.map((guide) => <article className="category-entry" key={guide.slug}><span className="meta">מדריך מעשי • {guide.readTime}</span><h3><Link href={`/articles/${guide.slug}`}>{guide.title}</Link></h3><p>{guide.description}</p></article>)}</div>
        </section>
        <div className="notice"><strong>שקיפות מערכתית:</strong> הכתבות מבוססות על המקורות המקושרים בכל עמוד. דיווחים מיוחסים לכלי התקשורת או לרשויות שמסרו אותם; טענות שטרם אומתו מוצגות כטענות. אין מדובר בעדכון חי אוטומטי.</div>
      </main>
      <footer className="footer"><div className="container footer-inner">
        <div><div className="brand" style={{color:"white"}}>Israel <span>Today</span></div><p>חדשות מישראל — דיוק, שקיפות וקישורים למקורות.</p></div>
        <div><strong>מידע</strong><nav className="footer-links" aria-label="קישורי מידע"><Link href="/about">אודות</Link>　<Link href="/authors/editorial-team">המערכת</Link>　<Link href="/editorial-policy">מדיניות מערכת ותיקונים</Link>　<Link href="/privacy">מדיניות פרטיות</Link></nav><small>© 2026 Israel Today</small></div>
      </div></footer>
    </>
  );
}
