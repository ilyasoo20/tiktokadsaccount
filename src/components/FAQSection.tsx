import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly do I get with each package?",
    answer:
      "Each package includes a USA business verified setup, a Verified Business Center (BC) with Admin/Owner access, and the specified number of TikTok Agency Ad Accounts with 0% VAT, worldwide targeting, and automatic payment enabled.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery is instant to 24 hours. You'll receive a secure handover via invite/transfer with step-by-step ownership and access confirmation.",
  },
  {
    question: "Can I target any country with these accounts?",
    answer:
      "Yes — worldwide targeting is supported where allowed by the account and entity settings. This gives you maximum flexibility for your ad campaigns.",
  },
  {
    question: "What happens if there's an issue with my account after delivery?",
    answer:
      "We offer a replacement if the package is not as described at delivery time (replacement timeframe agreed before purchase). After delivery, the buyer is responsible for compliance, creatives, payment method, and safe login practices.",
  },
  {
    question: "Do you offer pixel setup or events integration?",
    answer:
      "Yes — pixel setup and events integration are available as optional add-ons upon request. Just let us know when placing your order.",
  },
  {
    question: "Is the Business Center verified?",
    answer:
      "Absolutely. Every package comes with a fully verified Business Center. You'll receive Admin or Owner access as agreed before delivery.",
  },
  {
    question: "Can I upgrade my package later?",
    answer:
      "Yes, you can upgrade to a larger package at any time. Contact us on WhatsApp and we'll arrange the upgrade for you.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h2>
        <p className="text-muted-foreground text-center font-body mb-12">
          Everything you need to know before getting started.
        </p>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/40 transition-colors"
            >
              <AccordionTrigger className="font-heading font-semibold text-foreground text-left hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
