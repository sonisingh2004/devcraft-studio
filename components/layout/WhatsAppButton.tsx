import { SITE_CONFIG } from "@/data/agency";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE_CONFIG.name} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-30 inline-flex h-11 items-center rounded-full border border-white/15 bg-[#122638]/90 px-3 text-ivory-muted shadow-[0_10px_28px_rgba(6,14,22,0.35)] backdrop-blur-md transition-[border-color,background-color,color,box-shadow] duration-200 ease-brand hover:border-[#d68666]/60 hover:bg-[#173047] hover:text-ivory hover:shadow-[0_14px_32px_rgba(6,14,22,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:bottom-6 sm:right-6 print:hidden"
    >
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-sans text-xs font-medium text-ivory opacity-0 transition-[max-width,opacity,margin] duration-250 ease-brand group-hover:mr-2.5 group-hover:max-w-[140px] group-hover:opacity-100 group-focus-visible:mr-2.5 group-focus-visible:max-w-[140px] group-focus-visible:opacity-100 sm:inline-block">
        Chat on WhatsApp
      </span>
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
    </a>
  );
}
