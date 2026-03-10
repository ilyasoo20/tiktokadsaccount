import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

const BlogSection = () => {
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-body text-primary">Expert Resources</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Latest from Our <span className="text-gradient">Blog</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Strategies, guides, and insider tips to help you master TikTok advertising.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {featured.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-body bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body mb-4 flex-1 line-clamp-3">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-1 text-primary text-sm font-body font-medium">
                Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 border border-primary/30 text-primary font-heading font-semibold px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
