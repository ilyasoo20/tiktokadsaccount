import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

function sitemapPlugin() {
  return {
    name: 'generate-sitemap',
    closeBundle: async () => {
      try {
        const fs = await import('fs');
        const distPath = path.resolve(__dirname, 'dist');
        
        // Read the built JS to extract slugs - simpler: read source directly
        const blogPostsSource = fs.readFileSync(
          path.resolve(__dirname, 'src/data/blogPosts.ts'), 'utf-8'
        );
        
        const slugMatches = [...blogPostsSource.matchAll(/slug:\s*"([^"]+)"/g)];
        const dateMatches = [...blogPostsSource.matchAll(/date:\s*"([^"]+)"/g)];
        
        const SITE_URL = "https://tiktokadsaccount.com";
        
        let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>2026-03-09</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/blog</loc>
    <lastmod>2026-03-09</lastmod>
    <priority>0.9</priority>
  </url>\n`;
        
        for (let i = 0; i < slugMatches.length; i++) {
          const slug = slugMatches[i][1];
          const date = dateMatches[i] ? dateMatches[i][1] : '2026-03-09';
          sitemap += `  <url>
    <loc>${SITE_URL}/blog/${slug}</loc>
    <lastmod>${date}</lastmod>
    <priority>0.8</priority>
  </url>\n`;
        }
        
        sitemap += `</urlset>`;
        
        // Write to both dist and public
        fs.writeFileSync(path.resolve(distPath, 'sitemap.xml'), sitemap);
        fs.writeFileSync(path.resolve(__dirname, 'public/sitemap.xml'), sitemap);
        console.log(`✅ Sitemap generated with ${slugMatches.length + 2} URLs`);
      } catch (e) {
        console.warn('Sitemap generation skipped:', e);
      }
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    mode === "production" && sitemapPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
