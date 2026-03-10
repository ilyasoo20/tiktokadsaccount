import { ShieldCheck, Truck, RefreshCw } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

const GuaranteeSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-gradient-card rounded-2xl p-8 md:p-12 border border-border text-center">
          <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Our <span className="text-gradient">Guarantee</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mt-10 text-left">
            <div className="flex gap-4">
              <RefreshCw className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Replacement Policy</h3>
                <p className="text-muted-foreground text-sm font-body">
                  Replacement if the package is not as described at delivery time. Timeframe agreed before purchase.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Truck className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Secure Handover</h3>
                <p className="text-muted-foreground text-sm font-body">
                  Invite/transfer with step-by-step ownership and access confirmation.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <WhatsAppButton variant="inline">Contact Us Now</WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
