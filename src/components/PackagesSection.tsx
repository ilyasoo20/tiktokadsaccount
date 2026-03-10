import WhatsAppButton from "./WhatsAppButton";

const packages = [
  { name: "BC 3", accounts: 3, popular: false },
  { name: "BC 30", accounts: 30, popular: true },
  { name: "BC 50", accounts: 50, popular: false },
  { name: "BC 100", accounts: 100, popular: false },
];

const PackagesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Choose Your <span className="text-gradient">Package</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto font-body">
          All packages include 0% VAT, worldwide targeting, and automatic payment
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 ${
                pkg.popular
                  ? "bg-gradient-card border-glow-pink"
                  : "bg-gradient-card border border-border hover:border-glow"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 px-4 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-heading font-semibold">
                  Most Popular
                </span>
              )}

              <h3 className="font-heading font-bold text-2xl mt-4 mb-2 text-foreground">{pkg.name}</h3>
              <div className="text-5xl font-heading font-bold text-primary mb-1">{pkg.accounts}</div>
              <p className="text-muted-foreground text-sm mb-6 font-body">Agency Ad Accounts</p>

              <ul className="text-sm text-muted-foreground space-y-2 mb-8 font-body">
                <li>✓ Verified Business Center</li>
                <li>✓ 0% VAT</li>
                <li>✓ Worldwide Targeting</li>
                <li>✓ Automatic Payment</li>
              </ul>

              <WhatsAppButton variant="inline">Order Now</WhatsAppButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
