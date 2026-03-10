import { Star, MessageCircle, ShieldCheck } from "lucide-react";

import proof1 from "@/assets/proof1.png";
import proof2 from "@/assets/proof2.png";
import proof3 from "@/assets/proof3.png";
import proof4 from "@/assets/proof4.png";
import proof5 from "@/assets/proof5.png";
import proof6 from "@/assets/proof6.png";
import proof8 from "@/assets/proof8.png";
import review1 from "@/assets/review1.png";
import review2 from "@/assets/review2.png";
import review3 from "@/assets/review3.png";

const chatProofs = [
  { src: proof1, alt: "Customer proof - fast service delivery" },
  { src: proof2, alt: "Customer proof - account approved" },
  { src: proof3, alt: "Customer proof - best accounts" },
  { src: proof4, alt: "Customer proof - accounts working great" },
  { src: proof5, alt: "Customer proof - account setup" },
  { src: proof6, alt: "Customer proof - got access" },
];

const reviews = [
  {
    name: "rusev_jrl",
    country: "🇺🇸 United States",
    rating: 5,
    text: "Excellent experience! Huge thanks for the fast and high-quality work. The TikTok Business account was set up quickly and professionally. Highly recommend — reliable, efficient, and great communication.",
  },
  {
    name: "sanad1306",
    country: "🇧🇬 Bulgaria",
    rating: 5,
    text: "The best service ever! This young man is a true professional—excellent work, amazing attitude, and super fast in responding and getting the job done. I'm very happy with the results.",
  },
  {
    name: "gyflszolglatman",
    country: "🇭🇺 Hungary",
    rating: 5,
    text: "I had a great experience working with this freelancer. The communication was clear and professional from start to finish, and they were very open to feedback.",
  },
];

const platformReviews = [
  { src: review1, alt: "5-star review from rusev_jrl" },
  { src: review2, alt: "5-star review from sanad1306" },
  { src: review3, alt: "5-star review from gyflszolglatman" },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-body text-primary">Verified Social Proof</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Trusted by <span className="text-gradient">100+ Buyers</span> Worldwide
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Real conversations. Real results. See what our customers say after receiving their accounts.
          </p>
        </div>

        {/* Platform Reviews - cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground font-body text-sm mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-heading font-bold text-sm">
                  {review.name[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-foreground font-heading font-semibold text-sm">{review.name}</p>
                  <p className="text-muted-foreground text-xs">{review.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Marketplace Reviews Screenshots */}
        <div className="mb-16">
          <h3 className="text-xl font-heading font-semibold text-center mb-6 flex items-center justify-center gap-2">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            Marketplace Reviews
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {platformReviews.map((review, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-colors"
              >
                <img
                  src={review.src}
                  alt={review.alt}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Buyer feedback screenshot */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src={proof8} alt="Positive buyer feedback from marketplace" className="rounded-xl border border-border max-w-2xl w-full" loading="lazy" />
          </div>
        </div>

        {/* WhatsApp Chat Proofs */}
        <div>
          <h3 className="text-xl font-heading font-semibold text-center mb-6 flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Live Delivery Proofs
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {chatProofs.map((proof, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-colors group"
              >
                <img
                  src={proof.src}
                  alt={proof.alt}
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
