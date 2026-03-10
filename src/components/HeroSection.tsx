import heroBg from "@/assets/hero-bg.jpg";
import WhatsAppButton from "./WhatsAppButton";
import { Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-body text-primary">Instant to 24h Delivery</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
          Scale Your{" "}
          <span className="text-gradient">TikTok Ads</span>
          <br />
          Without Delays
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body">
          Get a fully set up, ready-to-use TikTok Agency Ads solution with a verified Business Center and scalable packages for teams and agencies.
        </p>

        <WhatsAppButton variant="hero">Get Started on WhatsApp</WhatsAppButton>
      </div>
    </section>
  );
};

export default HeroSection;
