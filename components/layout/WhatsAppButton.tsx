import { SITE_CONFIG } from "@/data/agency";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${SITE_CONFIG.name} on WhatsApp`}
      title="Message us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy-stroke bg-navy text-[#4ADE80] shadow-[0_10px_28px_rgba(14,30,45,0.22)] transition-colors duration-150 hover:border-terracotta hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:bottom-6 sm:right-6 print:hidden"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
