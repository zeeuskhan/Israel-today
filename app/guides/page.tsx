import type { Metadata } from "next";
import Link from "next/link";
import { evergreenArticles } from "../articles-evergreen";

export const metadata: Metadata = {
  title: "מדריכים שימושיים לחיים בישראל",
  description: "מדריכים מעשיים בעברית על ביטוח בריאות, מס הכנסה, זכויות עובדים, שכירות, דמי אבטלה, קצבאות, פתיחת עסק וארנונה.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "Israel Today",
    title: "מדריכים שימושיים לחיים בישראל | Israel Today",
    description: "מידע מעשי, הסברים ברורים וקישורים למקורות רשמיים."
  }
};

export default function GuidesPage() {
  const guides = [...evergreenArticles].sort((a, b) => a.title.localeCompare(b.title, "he"));
  const collectionData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "מדריכים שימושיים לחיים בישראל",
    description: "מדריכים מעשיים על זכויות, בריאות, עבודה, מיסוי, דיור ושירותים ציבוריים בישראל.",
    inLanguage: "he-IL",
    url: "https://todayisrael.vercel.app/guides",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://todayisrael.vercel.app/articles/${guide.slug}`,
        name: guide.title
      }))
    }
  };

  return (
    <>
      <div className="topline"><div className="container"><span>מדריכים מעשיים</span><span>Israel Today</span></div></div>
      <header className="masthead"><div className="container">
        <Link href="/" className="brand">Israel <span>Today</span></Link>
        <div className="tagline">מדריכים שימושיים לחיים בישראל — מידע ברור וקישורים למקורות</div>
        <nav className="nav" aria-label="ניווט ראשי"><Link href="/">ראשי</Link><Link href="/#latest">כל החדשות</Link><Link href="/search">חיפוש</Link></nav>
      </div></header>
      <main className="container search-page">
        <nav className="breadcrumbs"><Link href="/">ראשי</Link>　/　מדריכים שימושיים</nav>
        <h1>מדריכים שימושיים לחיים בישראל</h1>
        <p className="article-lead">הסברים מעשיים על זכויות ושירותים בישראל. בכל מדריך תמצאו צעדים ברורים וקישורים למקורות רשמיים. סכומים, מועדים ותנאי זכאות עשויים להשתנות, ולכן חשוב לבדוק את העדכון האחרון מול הרשות המוסמכת.</p>
        <section className="category-links">
          {guides.map((guide) => <article className="category-entry" key={guide.slug}>
            <span className="meta">{guide.category}　•　{guide.readTime}</span>
            <h2><Link href={`/articles/${guide.slug}`}>{guide.title}</Link></h2>
            <p>{guide.description}</p>
            <Link className="read-more" href={`/articles/${guide.slug}`}>למדריך המלא ←</Link>
          </article>)}
        </section>
        <p className="more-link"><Link href="/">← חזרה לחדשות ישראל</Link></p>
      </main>
      <footer className="footer"><div className="container"><Link href="/" className="brand" style={{color:"white"}}>Israel <span>Today</span></Link><p>מידע מעשי, דיוק וקישורים למקורות.</p><small>© 2026 Israel Today</small></div></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionData) }} />
    </>
  );
}
