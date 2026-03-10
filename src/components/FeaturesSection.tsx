import { CheckCircle, Globe, Shield, Clock, Headphones, Settings } from "lucide-react";

const features = [
  { icon: CheckCircle, title: "USA Business Verified", desc: "Verified setup subject to availability" },
  { icon: Shield, title: "Verified Business Center", desc: "Admin/Owner or Admin access as agreed" },
  { icon: Globe, title: "Worldwide Targeting", desc: "Target audiences globally where supported" },
  { icon: Clock, title: "Instant Delivery", desc: "Get your accounts in under 24 hours" },
  { icon: Settings, title: "Clean Setup", desc: "No active restrictions at delivery" },
  { icon: Headphones, title: "24/7 Support", desc: "Always available, fast response" },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          What You <span className="text-gradient">Get</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto font-body">
          Everything included with your ADvizo TikTok Agency Ads package
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-gradient-card rounded-xl p-6 border border-border hover:border-glow transition-all duration-300 group"
            >
              <f.icon className="w-8 h-8 text-primary mb-4 group-hover:drop-shadow-[0_0_10px_hsl(174,100%,50%,0.5)] transition-all" />
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{f.title}</h3>
              <p className="text-muted-foreground text-sm font-body">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
