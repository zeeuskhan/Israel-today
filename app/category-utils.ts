import { articles } from "./articles";
import { extraArticles } from "./articles-extra";
import { evergreenArticles } from "./articles-evergreen";

export const categorySlugs: Record<string, string> = {
  "פוליטיקה": "politics",
  "חדשות מקומיות": "local-news",
  "ביטחון": "security",
  "ביטחון ודיפלומטיה": "security-diplomacy",
  "כלכלה": "economy",
  "חוץ ודיפלומטיה": "world-diplomacy",
  "חברה": "society",
  "בריאות הציבור": "public-health",
  "כלכלה וביטחון": "economy-security",
  "כלכלה ופוליטיקה": "economy-politics",
  "אזורי": "regional"
};

export function categoryPath(category: string): string {
  const slug = categorySlugs[category] ?? encodeURIComponent(category);
  return `/category/${slug}`;
}

export function categoryFromSlug(slug: string): string | undefined {
  const mapped = Object.entries(categorySlugs).find(([, value]) => value === slug)?.[0];
  if (mapped) return mapped;
  let decoded = slug;
  try { decoded = decodeURIComponent(slug); } catch {}
  return [...articles, ...extraArticles, ...evergreenArticles].some((article) => article.category === decoded) ? decoded : undefined;
}
