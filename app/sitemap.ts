import type { MetadataRoute } from "next";
import { articles } from "./articles";
import { extraArticles } from "./articles-extra";
import { evergreenArticles } from "./articles-evergreen";
const allArticles = [...articles, ...extraArticles, ...evergreenArticles];
import { categoryPath } from "./category-utils";

const baseUrl = "https://todayisrael.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticleDate = allArticles.reduce(
    (latest, article) => Math.max(latest, new Date(article.updatedAt ?? article.publishedAt).getTime()),
    0
  );

  return [
    {
      url: baseUrl,
      lastModified: latestArticleDate ? new Date(latestArticleDate) : undefined,
      changeFrequency: "hourly",
      priority: 1
    },
    { url: `${baseUrl}/salary-tax-toolkit`, changeFrequency: "monthly" as const, priority: 0.85 },
    ...["about", "editorial-policy", "privacy", "authors/editorial-team", "guides"].map((path) => ({
      url: `${baseUrl}/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3
    })),
    ...Array.from(new Set(allArticles.map((article) => article.category))).filter((category) => allArticles.filter((article) => article.category === category || (category === "ביטחון" && article.category === "ביטחון ודיפלומטיה")).length >= 2).map((category) => ({
      url: `${baseUrl}${categoryPath(category)}`,
      changeFrequency: "daily" as const,
      priority: 0.7
    })),
    ...allArticles.map((article) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      changeFrequency: "daily" as const,
      priority: 0.8
    }))
  ];
}
