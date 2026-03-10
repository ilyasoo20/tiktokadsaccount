import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import PackagesSection from "@/components/PackagesSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import ClientResultsSection from "@/components/ClientResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import SEOHead from "@/components/SEOHead";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What exactly do I get with each package?",
      "acceptedAnswer": { "@type": "Answer", "text": "Each package includes a USA business verified setup, a Verified Business Center (BC) with Admin/Owner access, and the specified number of TikTok Agency Ad Accounts with 0% VAT, worldwide targeting, and automatic payment enabled." }
    },
    {
      "@type": "Question",
      "name": "How long does delivery take?",
      "acceptedAnswer": { "@type": "Answer", "text": "Delivery is instant to 24 hours. You'll receive a secure handover via invite/transfer with step-by-step ownership and access confirmation." }
    },
    {
      "@type": "Question",
      "name": "Can I target any country with these accounts?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes — worldwide targeting is supported where allowed by the account and entity settings. This gives you maximum flexibility for your ad campaigns." }
    },
    {
      "@type": "Question",
      "name": "What happens if there's an issue with my account after delivery?",
      "acceptedAnswer": { "@type": "Answer", "text": "We offer a replacement if the package is not as described at delivery time (replacement timeframe agreed before purchase). After delivery, the buyer is responsible for compliance, creatives, payment method, and safe login practices." }
    },
    {
      "@type": "Question",
      "name": "Is the Business Center verified?",
      "acceptedAnswer": { "@type": "Answer", "text": "Every package comes with a fully verified Business Center. You'll receive Admin or Owner access as agreed before delivery." }
    },
    {
      "@type": "Question",
      "name": "Can I upgrade my package later?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can upgrade to a larger package at any time. Contact us on WhatsApp and we'll arrange the upgrade for you." }
    }
  ]
};

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <SEOHead
        title="Buy TikTok Agency Ads Accounts | Verified Business Center | ADvizo"
        description="Get verified TikTok Agency Ads accounts with Business Center access. 0% VAT, worldwide targeting, instant to 24h delivery. Scale your TikTok ads today."
        canonical="/"
        jsonLd={faqJsonLd}
      />
      <HeroSection />
      <FeaturesSection />
      <PackagesSection />
      <GuaranteeSection />
      <ClientResultsSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />

      {/* Footer */}
      <footer className="py-8 border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-body">
          © 2026 ADvizo. All rights reserved.
        </p>
      </footer>

      {/* Floating WhatsApp */}
      <WhatsAppButton variant="fixed" />
    </main>
  );
};

export default Index;
