import { SITE_CONFIG } from "@/data/agency";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${SITE_CONFIG.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-30 inline-flex h-11 items-center gap-2.5 rounded-md border border-navy-stroke bg-navy px-3.5 text-sm font-medium text-ivory shadow-[0_10px_28px_rgba(14,30,45,0.22)] transition-colors duration-150 hover:border-terracotta hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:bottom-6 sm:right-6 sm:px-4 print:hidden"
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#25D366]/15 text-[#4ADE80]"
      >
        <WhatsAppIcon className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
