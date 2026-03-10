import { TrendingUp, Eye, MousePointerClick, DollarSign } from "lucide-react";

import campaign1 from "@/assets/campaign_1.png";
import campaign2 from "@/assets/campaign_2.png";
import campaign3 from "@/assets/campaign_3.png";
import campaign4 from "@/assets/campaign_4.png";

const caseStudies = [
  {
    label: "E-commerce Client",
    niche: "Dropshipping",
    image: campaign3,
    metrics: {
      spend: "$2,480",
      impressions: "2.78M",
      clicks: "21,695",
      cpc: "$0.11",
      cpm: "$0.89",
    },
    highlight: "2.78M impressions at $0.11 CPC",
  },
  {
    label: "Fashion Brand",
    niche: "Apparel & Accessories",
    image: campaign2,
    metrics: {
      spend: "$1,071",
      impressions: "657K",
      clicks: "6,735",
      cpc: "$0.16",
      cpm: "$1.63",
    },
    highlight: "657K impressions at $0.16 CPC",
  },
  {
    label: "Beauty & Wellness",
    niche: "Health Products",
    image: campaign4,
    metrics: {
      spend: "$331",
      impressions: "405K",
      clicks: "3,067",
      cpc: "$0.11",
      cpm: "$0.82",
    },
    highlight: "405K impressions at $0.11 CPC",
  },
  {
    label: "Tech Startup",
    niche: "App Install Campaign",
    image: campaign1,
    metrics: {
      spend: "$130",
      impressions: "207K",
      clicks: "1,619",
      cpc: "$0.08",
      cpm: "$0.63",
    },
    highlight: "207K impressions at $0.08 CPC",
  },
];

const ClientResultsSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-body text-primary">Real Client Results</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Campaigns Powered by <span className="text-gradient">Our Accounts</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            These are real TikTok Ads Manager stats from clients using our agency accounts — low CPCs, massive reach.
          </p>
        </div>

        {/* Case Study Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((study, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-colors group"
            >
              {/* Screenshot */}
              <div className="overflow-hidden">
                <img
                  src={study.image}
                  alt={`Campaign results for ${study.label}`}
                  className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{study.label}</h3>
                    <p className="text-xs text-muted-foreground font-body">{study.niche}</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-body font-medium">
                    {study.highlight}
                  </span>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-4 gap-3 pt-4 border-t border-border">
                  <div className="text-center">
                    <DollarSign className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1" />
                    <p className="text-foreground font-heading font-bold text-sm">{study.metrics.spend}</p>
                    <p className="text-muted-foreground text-[10px] font-body">Spend</p>
                  </div>
                  <div className="text-center">
                    <Eye className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1" />
                    <p className="text-foreground font-heading font-bold text-sm">{study.metrics.impressions}</p>
                    <p className="text-muted-foreground text-[10px] font-body">Impressions</p>
                  </div>
                  <div className="text-center">
                    <MousePointerClick className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1" />
                    <p className="text-foreground font-heading font-bold text-sm">{study.metrics.clicks}</p>
                    <p className="text-muted-foreground text-[10px] font-body">Clicks</p>
                  </div>
                  <div className="text-center">
                    <TrendingUp className="w-3.5 h-3.5 text-primary mx-auto mb-1" />
                    <p className="text-primary font-heading font-bold text-sm">{study.metrics.cpc}</p>
                    <p className="text-muted-foreground text-[10px] font-body">CPC</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientResultsSection;
