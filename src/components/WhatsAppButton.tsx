import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/213541859244";

interface WhatsAppButtonProps {
  variant?: "hero" | "fixed" | "inline";
  children?: React.ReactNode;
}

const WhatsAppButton = ({ variant = "inline", children }: WhatsAppButtonProps) => {
  const base = "inline-flex items-center gap-2 font-heading font-semibold transition-all duration-300 cursor-pointer";

  const styles = {
    hero: `${base} px-8 py-4 text-lg rounded-xl bg-[#25D366] text-primary-foreground hover:bg-[#20BD5A] shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_50px_rgba(37,211,102,0.5)] animate-pulse-glow`,
    fixed: `${base} fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full bg-[#25D366] text-primary-foreground hover:bg-[#20BD5A] shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:scale-105`,
    inline: `${base} px-6 py-3 rounded-lg bg-[#25D366] text-primary-foreground hover:bg-[#20BD5A] hover:scale-105`,
  };

  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles[variant]}>
      <MessageCircle className="w-5 h-5" />
      {children || "Chat on WhatsApp"}
    </a>
  );
};

export default WhatsAppButton;
