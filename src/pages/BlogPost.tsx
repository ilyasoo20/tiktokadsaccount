import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Tag, Calendar } from "lucide-react";
import { getPostBySlug, blogPosts } from "@/data/blogPosts";
import { blogImages } from "@/data/blogImages";
import WhatsAppButton from "@/components/WhatsAppButton";
import SEOHead from "@/components/SEOHead";
import { useEffect } from "react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-primary font-body hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  // Simple markdown-like renderer
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: JSX.Element[] = [];
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-2 text-muted-foreground font-body mb-6 ml-2">
            {listItems.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    const formatInline = (text: string) => {
      return text
        .replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line === "") {
        flushList();
        continue;
      }

      if (line.startsWith("### ")) {
        flushList();
        elements.push(
          <h3 key={`h3-${i}`} className="text-xl font-heading font-semibold text-foreground mt-8 mb-3">
            {line.slice(4)}
          </h3>
        );
      } else if (line.startsWith("## ")) {
        flushList();
        elements.push(
          <h2 key={`h2-${i}`} className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith("- ")) {
        listItems.push(line.slice(2));
      } else if (/^\d+\.\s/.test(line)) {
        flushList();
        listItems.push(line.replace(/^\d+\.\s/, ""));
      } else {
        flushList();
        elements.push(
          <p
            key={`p-${i}`}
            className="text-muted-foreground font-body leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: formatInline(line) }}
          />
        );
      }
    }
    flushList();
    return elements;
  };

  // Related posts
  const related = blogPosts
    .filter((p) => p.id !== post.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "dateModified": post.date,
    "author": { "@type": "Organization", "name": "ADvizo" },
    "publisher": {
      "@type": "Organization",
      "name": "ADvizo",
      "logo": { "@type": "ImageObject", "url": "https://tiktokadsaccount.com/favicon.png" }
    },
    "mainEntityOfPage": `https://tiktokadsaccount.com/blog/${post.slug}`,
    ...(blogImages[post.id] ? { "image": blogImages[post.id].src } : {}),
  };

  return (
    <main className="min-h-screen bg-background">
      <SEOHead
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        article={{
          publishedTime: post.date,
          section: post.category,
          tags: post.secondaryKeywords.slice(0, 5),
        }}
        jsonLd={articleJsonLd}
      />
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-primary font-heading font-bold text-xl">
            ADvizo
          </Link>
          <Link
            to="/blog"
            className="text-sm text-muted-foreground hover:text-primary transition-colors font-body flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> All Articles
          </Link>
        </div>
      </header>

      {/* Article */}
      <article className="py-12 md:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-body bg-primary/10 text-primary px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
              <Clock className="w-3 h-3" /> {post.readTime}
            </span>
            <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Keywords */}
          <div className="flex flex-wrap gap-2 mb-10 pb-8 border-b border-border">
            <Tag className="w-4 h-4 text-muted-foreground mt-0.5" />
            {post.secondaryKeywords.slice(0, 5).map((kw) => (
              <span key={kw} className="text-xs bg-card border border-border text-muted-foreground px-2.5 py-1 rounded-full">
                {kw}
              </span>
            ))}
          </div>

          {/* Featured Image */}
          {blogImages[post.id] && (
            <figure className="mb-10">
              <img
                src={blogImages[post.id].src}
                alt={blogImages[post.id].alt}
                className="w-full rounded-xl object-cover aspect-video"
                loading="eager"
              />
              <figcaption className="text-xs text-muted-foreground font-body mt-3 text-center italic">
                {blogImages[post.id].caption}
              </figcaption>
            </figure>
          )}

          {/* Content */}
          <div className="prose-custom">{renderContent(post.content)}</div>

          {/* CTA */}
          <div className="mt-12 bg-card border border-primary/20 rounded-xl p-8 text-center">
            <h3 className="text-xl font-heading font-bold text-foreground mb-2">
              Ready to Get Your TikTok Agency Account?
            </h3>
            <p className="text-muted-foreground font-body text-sm mb-4">
              Get a verified account with Business Center access — delivered in 24 hours.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-heading font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              View Packages <ArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="pb-24 border-t border-border pt-12">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Related Articles</h2>
          <div className="grid gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                to={`/blog/${r.slug}`}
                className="flex items-start gap-4 bg-card border border-border rounded-lg p-4 hover:border-primary/40 transition-colors group"
              >
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors text-sm md:text-base">
                    {r.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body mt-1">{r.readTime} · {r.category}</p>
                </div>
                <ArrowLeft className="w-4 h-4 text-primary rotate-180 mt-1 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-body">
          © 2026 ADvizo. All rights reserved.
        </p>
      </footer>

      <WhatsAppButton variant="fixed" />
    </main>
  );
};

export default BlogPost;
