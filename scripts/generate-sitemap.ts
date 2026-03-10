// This script generates sitemap.xml from blogPosts data
// Run: npx tsx scripts/generate-sitemap.ts
import { blogPosts } from "../src/data/blogPosts";
import { writeFileSync } from "fs";

const SITE_URL = "https://tiktokadsaccount.com";

const urls = [
  { loc: "/", priority: "1.0", lastmod: "2026-03-09" },
  { loc: "/blog", priority: "0.9", lastmod: "2026-03-09" },
  ...blogPosts.map((post) => ({
    loc: `/blog/${post.slug}`,
    priority: "0.8",
    lastmod: post.date,
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

writeFileSync("public/sitemap.xml", sitemap);
console.log(`✅ Sitemap generated with ${urls.length} URLs`);
